---
'@autoguru/overdrive': patch
---

Floating overlays fade in each time they open (`animation.duration.short`,
`decelerate`, opacity only) instead of appearing in one frame: everything placed
by `Positioner` (`Flyout`, `DropDown`, `AutoSuggest`, `Tooltip`, `SplitButton`
and the rest) and `Popover`, including its full-screen dialog on a phone.
Nothing moves, there is no closing animation, and nothing fades under
`prefers-reduced-motion: reduce`. A browser test that checks an overlay's
content is visible straight after opening it should wait for the fade (about 150
ms).
