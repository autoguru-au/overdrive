---
'@autoguru/overdrive': minor
---

Add `ActionCard`, a card that is one link or one button: a heading with optional
supporting copy, media before it and a chevron after it.

- Pass `href` to render a link (optionally through a router's link component
  with `as`), or `onClick` to render a button. The card holds no other
  interactive content.
- The card's accessible name is everything it shows: the heading, then the
  description, then any custom `trailing` content. So the name holds the visible
  label (WCAG 2.5.3, Label in Name). `media` and the default chevron are
  decorative.
- Every state occupies the same box: hover, pressed, focus and disabled change
  colour, outline and cursor, never size or position. The media slot is a fixed
  square on a tinted tile, which holds its place while an image loads. The
  default chevron sits level with it, and a disabled card mutes its image.
- On hover and focus the chevron moves a step the way it points, and colours
  ease between states, unless the user asks for less motion.
- Custom `trailing` content sits beside the copy while the copy keeps half the
  room, and moves beneath it, on the copy's leading edge, when there is not room
  for both, so it is shown in full at any width.
- It takes its look from the existing theme: an `OptionGrid` item's padding and
  minimum height, an interactive `FilterChip`'s hover colours and the shared
  focus outline.
- Layout uses logical properties, and the default chevron mirrors in
  right-to-left layouts.
- Import it from `@autoguru/overdrive/components/ActionCard`. It joins the
  package barrels, and with them the precompiled entry, in a separate change.
- All copy arrives through props, so the component carries no text of its own.
