---
'@autoguru/overdrive': minor
---

Add ActivityBadge component (DS-2026): active/pending/inactive status indicator.

A small coloured dot with the status in words beside it. The dot is never the
only signal: the type requires a visible `label`, which is the badge's only
name, and the dot beside it is decorative and hidden from assistive technology.
With copy that draws nothing, such as an empty string, the badge draws nothing
at all, so a dot never shows without its words. `detail` adds secondary text
after the label, one size smaller, such as a relative time formatted by the
caller. The dot is a saturated core in a soft halo of the same hue, and it holds
a fixed box, so a status change moves nothing.

Import it from `@autoguru/overdrive/components/ActivityBadge`.
