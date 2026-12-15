---
'@autoguru/overdrive': minor
---

TableHeadCell: a new `sortIconPosition` prop sets the side of the label the sort
icon sits on. `'start'` puts the icon before the label and `'end'` puts it
after. When the prop is not set, nothing changes: a right-aligned header has the
icon before the label, and a left-aligned or centred header has it after. Use
`sortIconPosition="end"` on a right-aligned column to line its icon up with the
other columns.
