---
'@autoguru/overdrive': minor
---

Menu: a new `Menu` and `MenuItem` pair for overflow (kebab) actions, with the
WAI-ARIA menu button pattern built in. The trigger carries
`aria-haspopup="menu"` and `aria-expanded`, the list is a `role="menu"` of
`role="menuitem"` buttons, and the keyboard works without extra wiring: the
first item takes focus on open, the arrow keys move with wrap, Home and End jump
to the ends, typing a character moves to the next item starting with it, and
Escape or Tab close the menu and return focus to the trigger. Escape stops at
the menu, so a menu inside a modal does not close the modal too. Disabled items
stay reachable, so screen reader users know they exist, but do nothing when
picked.

Focused items show the design-system focus ring, items take a leading `icon`,
and picking an item closes the menu unless it sets `closeOnSelect={false}`. The
trigger is icon-only by default, with `label` as its accessible name.

Use it in place of a `DropDown` built as a menu. `DropDown` itself does not
change.
