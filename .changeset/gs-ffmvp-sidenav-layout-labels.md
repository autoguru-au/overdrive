---
'@autoguru/overdrive': patch
---

SideNav: when `type` changes after the first paint, the labels fade in
(`animation.duration.short`, opacity only) instead of appearing in one frame.
The labels of the first paint are simply there, and nothing fades under
`prefers-reduced-motion: reduce`. The rail's width is still the shell's: a new
_Animated shell_ story shows a shell animating its column with
`grid-template-columns`.
