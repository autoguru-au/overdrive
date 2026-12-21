---
'@autoguru/overdrive': patch
---

Anchor: the label now takes its colour from the element it renders, instead of
setting the link colour on itself. A plain Anchor looks the same. A Button
rendered as an Anchor (`<Button as={<Anchor />}>`), or an Anchor rendered as a
Button, now shows the button's own label colour rather than the link colour. In
a dark theme the link colour on a primary fill could fall well under 4.5:1.
