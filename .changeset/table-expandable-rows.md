---
'@autoguru/overdrive': minor
---

TableRow: add opt-in expandable rows for roll-up tables. `expandable`,
`expanded` and `onExpandedChange` make a parent row a controlled disclosure,
like `TableHeadCell`'s `sort` and `onSort`, and `childRows` holds the rows shown
under it while it is open. An expandable row requires `expandLabel`, the
translated accessible name of its disclosure button. The row gets a leading cell
with a real button that carries `aria-expanded` and `aria-controls` and toggles
on click, Enter and Space. A click elsewhere on the row toggles it too, unless
it lands on a button, link or form control inside the row. Child rows render
only while their parent is open, so they are absent from the accessibility tree
when collapsed. Tables nest one level only.

`expandedContent` takes any node instead of, or as well as, child rows: a
description, a card or a form. It shows in one full-width row under the parent
while it is open, and a click or typing inside it never toggles the row.

The leading cell is an extra column: give it a track in `columnTemplate` and a
`TableHeadCell` with a visually hidden label. `expandable={false}` renders the
leading cell empty, so a row with nothing to expand stays aligned.

An expanded parent takes `background.emphasisInactive`; child rows rest on
`background.emphasisLight` and hover to `background.emphasisInactive`. Rows that
do not pass `expandable` render exactly as before.
