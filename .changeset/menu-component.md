---
'@autoguru/overdrive': minor
---

Menu: a new `Menu` and `MenuItem` pair for overflow (kebab) actions, with the
WAI-ARIA menu button pattern built in. The trigger carries
`aria-haspopup="menu"` and `aria-expanded`, the list is a `role="menu"` of
`role="menuitem"` buttons, and the keyboard works without extra wiring: the
first item takes focus on open, the arrow keys move with wrap, Home and End jump
to the ends, and Escape or Tab close the menu and return focus to the trigger.
Focused items show the design-system focus ring, items take a leading `icon`,
and picking an item closes the menu unless it sets `closeOnSelect={false}`. The
trigger is icon-only by default, with `label` as its accessible name.

Use it in place of a `DropDown` built as a menu. `DropDown` itself does not
change.
