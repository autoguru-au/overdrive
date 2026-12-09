---
'@autoguru/overdrive': patch
---

Toast: a new toast drops in from just above its place as it fades in
(`animation.duration.medium`, `decelerate`), instead of appearing in one frame.
Toasts already showing don't move, and nothing moves under
`prefers-reduced-motion: reduce`. Removes a `transition` on the toast stack that
named no real property.
