---
'@autoguru/overdrive': minor
---

Add an opt-in `intent` prop to `TableRow`
(`'danger' | 'information' | 'success' | 'warning'`). It paints an
`IntentStripe` along the inline-start edge of the row's first cell (which must
be a `TableCell`) and mirrors the value to `data-intent` on the row. The stripe
is decorative and takes no space, so put the status it stands for in a cell as
text too.

`IntentStripe` now positions itself with `inset-inline-start` instead of `left`.
It renders at the same edge as before in left-to-right text and moves to the
right edge in right-to-left text. This applies wherever it is used, including
the stripe in `Alert` and `Toaster`.

Without `intent` the row renders exactly as before.
