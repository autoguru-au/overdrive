---
'@autoguru/overdrive': patch
---

Modal: the backdrop fades in from clear with the dialog
(`animation.duration.long`) instead of appearing at full strength in one frame.
The dialog's fade and growth now run on the motion tokens, its growth only under
`prefers-reduced-motion: no-preference`. Closing is unchanged.
