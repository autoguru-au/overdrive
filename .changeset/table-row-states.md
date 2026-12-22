---
'@autoguru/overdrive': minor
---

Table: rows take the DS-2026 interaction styles by default. Hovering a row now
paints the green hover tint (the outlined primary button hover colour) instead
of grey. A new `selected` prop on `TableRow` paints the selected background and
a 2px brand bar along the left edge of the first cell, without moving any cell
content, and sets `aria-selected` on the row. Hovering a selected row shows the
hover tint and keeps the bar. Keyboard focus inside a row draws a focus ring
around the whole row. A tenant brand recolours the hover tint and the selected
bar.
