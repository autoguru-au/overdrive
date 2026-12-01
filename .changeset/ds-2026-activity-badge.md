---
'@autoguru/overdrive': minor
---

Add ActivityBadge component (DS-2026): active/pending/inactive status indicator.

A small coloured dot with the status in words beside it. The dot is never the
only signal: the type requires a visible `label`, and the dot beside it is
decorative. An optional `aria-label` is read in place of the label. The type
cannot catch copy that draws nothing, such as an empty string. `detail` adds
secondary text after the label, such as a relative time formatted by the caller.
The dot holds a fixed box, so a status change moves nothing.

Import it from `@autoguru/overdrive/components/ActivityBadge`.
