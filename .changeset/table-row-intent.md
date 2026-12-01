---
'@autoguru/overdrive': minor
---

Add an opt-in `intent` prop to `TableRow`
(`'danger' | 'information' | 'success' | 'warning'`). It paints an
`IntentStripe` along the left edge of the row's first cell (which must be a
`TableCell`) and mirrors the value to `data-intent` on the row. The stripe is
decorative and takes no space, so put the status it stands for in a cell as text
too.

Without `intent` the row renders exactly as before.
