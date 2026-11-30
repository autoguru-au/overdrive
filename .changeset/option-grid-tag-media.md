---
'@autoguru/overdrive': minor
---

**OptionGrid**: an option item can now carry a `tag` and `media`. Both are
optional and must not be interactive.

- `tag` (`ReactNode`) is shown on its own line above the label, in a slot of
  fixed height. While any option has a tag every option reserves that slot, so
  options are the same height with and without a tag, and tags can move between
  options or change without moving anything. The slot arrives with the first tag
  and goes with the last, so the options grow or shrink once when that happens:
  where tags load or clear after the first render, keep at least one tag on
  screen. Keep tags short: a tag wider than its option is cut short. A string is
  shown as a neutral `Badge`, and so is a number, formatted for the current
  locale. The tag is read out as part of the option's name, before the label.
- `media` (`ReactElement`) is shown before the label in a fixed square box, so
  nothing moves when an image loads. It is decorative: hidden from assistive
  technology and inert.

A grid that uses neither keeps its markup and classes, with two small changes
that reach every grid: the root now carries `data-od-component="option-grid"`,
and changing `indicator` now updates options that are already on screen.
