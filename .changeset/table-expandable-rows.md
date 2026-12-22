---
'@autoguru/overdrive': minor
---

TableRow: add opt-in expandable rows for roll-up tables. `expandable`,
`expanded` and `onExpandedChange` make a parent row a controlled disclosure,
like `TableHeadCell`'s `sort` and `onSort`, and `childRows` holds the rows shown
under it while it is open. The row gets a leading cell with a real button that
carries `aria-expanded` and `aria-controls`, and a click on the row toggles it
too. Child rows render only while their parent is open, so they are absent from
the accessibility tree when collapsed, and they get `aria-level`,
`aria-posinset` and `aria-setsize`. Tables nest one level only. An expanded
parent takes `background.emphasisInactive`; child rows rest on
`background.emphasisLight` and hover to `background.emphasisInactive`. Rows that
do not pass `expandable` render exactly as before.
