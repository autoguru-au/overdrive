---
'@autoguru/overdrive': minor
---

Add `ActionCard`, a card that is one link or one button: a heading with optional
supporting copy, media before it and a chevron after it.

- Pass `href` to render a link (optionally through a router's link component
  with `as`), or `onClick` to render a button. The card holds no other
  interactive content.
- The heading is the accessible name; the description and any custom `trailing`
  content form the accessible description. `media` and the default chevron are
  decorative.
- Every state occupies the same box: hover, focus and disabled change colour,
  outline and cursor, never size or position, and the media slot is a fixed
  square.
- It takes its look from the existing theme: an `OptionGrid` item's padding and
  minimum height, an interactive `FilterChip`'s hover colours and the shared
  focus outline.
- Layout uses logical properties, and the default chevron mirrors in
  right-to-left layouts.
- Import it from `@autoguru/overdrive/components/ActionCard`. It joins the
  package barrels, and with them the precompiled entry, in a separate change.
- All copy arrives through props, so the component carries no text of its own.
