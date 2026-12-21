---
'@autoguru/overdrive': minor
---

Badge: a new `ghost` look shows the label and its icon with no fill and no
border. The label is set in sentence case and secondary ink in every colour, and
`colour` tints the icon only, so a ghost badge needs an `icon`: the type
requires one, and Badge warns in development without it. A ghost badge is as
tall as the other looks, and it drops the inline padding so its label lines up
with the text around it. Badges in the other looks do not change.
