---
'@autoguru/overdrive': minor
---

Button: `aria-busy` reaches the button

`Button` dropped an `aria-busy` that you passed, without a type error. It now
passes it on, so a button that keeps its label while it works, such as "Load
more", can tell a screen reader so. Nothing is rendered when you don't set it,
and `isLoading` is as it was.
