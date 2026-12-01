---
'@autoguru/overdrive': minor
---

Add SideNav (DS-2026): `SideNav`, `SideNavSection` and `SideNavItem`, the
vertical navigation rail of an application shell, in a `textIcon` and an
`iconOnly` layout.

Rows are rounded and sit inside the rail's padding, and the rail draws its own
trailing border. The current page is tinted, carries a bar on its leading edge
and has a heavier label, the same at every level. A closed section that holds
the current page carries that mark on its header. A section's items run beside a
rule dropped from its icon, start where its label starts and are set a step
smaller. A section header is a disclosure button whose caret turns. A section
that cannot be closed has a small group label for a header.

The expanded rail fills the column its shell gives it and is never narrower than
four icon-only rails. From the tablet breakpoint up a label too long for it is
cut with an ellipsis and shown in full in a tooltip; below that breakpoint it
wraps. The icon-only rail draws no label: the label is the accessible name and a
tooltip, and an item without an icon shows the first two characters of its
label. Every row keeps its place when the layout changes.
