---
'@autoguru/overdrive': minor
---

Badge: a new opt-in `icon` prop shows an icon beside the label, and
`iconPosition` chooses its side: `'start'` (the default) puts it before the
label and `'end'` after it, in the reading direction. The icon is as tall as one
line of the label, takes the label's colour and is hidden from assistive
technology. A long label still ends in an ellipsis and the icon is never
clipped. Badges without an icon do not change.
