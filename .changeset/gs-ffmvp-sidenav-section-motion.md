---
'@autoguru/overdrive': patch
---

SideNav: a section now slides open and shut instead of snapping. The rows below
it move with the caret, over `animation.duration.medium` with the standard
easing, and nothing above it moves. A closed section is `inert` at once and
`visibility: hidden` once shut, so its rows leave the Tab order and the
accessibility tree as before. Under `prefers-reduced-motion: reduce` it opens
and closes instantly. The section's list now sits in a wrapping `div` and no
longer carries the `hidden` attribute.
