---
'@autoguru/overdrive': minor
---

Add `DescriptionList` and `DescriptionListItem`: a native description list (`dl`
with a `div` around each `dt` and `dd` pair) for the details of one thing, such
as a vehicle, a booking or an account.

- `layout` is `stacked` (value beneath its term) or `inline` (value beside its
  term). The `inline` term column has a fixed width, the theme's space step
  `12`, so a long or translated term wraps inside its own cell and the values do
  not move sideways. An item too narrow for both shows the value beneath its
  term.
- `columns` is `1`, `2` or `3`, the most columns of items. The list drops to
  fewer when its container is too narrow, with no media or container query.
- `size` is `standard` or `small`, using the theme's text sizes through the same
  `typography()` utility as `Text`.
- Every value reserves one line at the list's size, so a one-line value that
  loads late does not change the height of the list.

The component holds no text: terms and values arrive through
`DescriptionListItem`, already translated and formatted.
