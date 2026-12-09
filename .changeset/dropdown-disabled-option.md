---
'@autoguru/overdrive': patch
---

A disabled `DropDownOption` is now disabled: it ignores clicks and says so to
assistive technology with `aria-disabled`. Before, it only looked disabled.
