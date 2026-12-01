---
'@autoguru/overdrive': minor
---

Add `DescriptionList` and `DescriptionListItem`: a native description list (`dl`
with a `div` around each `dt` and `dd` pair) for the details of one thing, such
as a vehicle, a booking or an account.

- `layout` is `stacked` (value beneath its term) or `inline` (value beside its
  term, on the same baseline). The `inline` term column has a fixed width built
  from the theme's space steps, wide enough for an everyday term of two or three
  words. A longer or translated term wraps inside its own cell, hyphenated where
  the browser knows the language, and the values do not move sideways. An item
  too narrow for the term and a value wide enough for a date or an identifier,
  as on a narrow phone, shows the value beneath its term.
- `columns` is `1`, `2` or `3`, the most columns of items. The list drops to
  fewer when its container is too narrow, with no media or container query.
- `size` is `standard` or `small`, using the theme's text sizes through the same
  `typography()` utility as `Text`. `small` also narrows the term column.
- Every value reserves one line at the list's size, so a one-line value that
  loads late does not change the height of the list.
- Import it from `@autoguru/overdrive/components/DescriptionList`. It joins the
  package barrels, and with them the precompiled entry, in a separate change.

The component holds no text: terms and values arrive through
`DescriptionListItem`, already translated and formatted.
