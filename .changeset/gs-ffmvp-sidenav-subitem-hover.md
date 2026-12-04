---
'@autoguru/overdrive': patch
---

SideNav: a nested item's row now starts just clear of its section's rule, so its
hover and pressed tint, its current-page bar and its focus ring stay inside the
section instead of running the full width of the rail over the rule. The label
does not move, and top-level rows are unchanged.
