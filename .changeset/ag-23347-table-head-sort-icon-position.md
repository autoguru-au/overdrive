---
'@autoguru/overdrive': minor
---

TableHeadCell: a new opt-in `sortIconPosition` prop chooses which side of the
label the sort icon sits on. Use `'start'` to put it before the label and
`'end'` to put it after. A right-aligned column can now pass
`sortIconPosition="end"` to match the other columns in the table and stay
right-aligned. When the prop is not set, the icon side still follows `align`, so
existing tables do not change.
