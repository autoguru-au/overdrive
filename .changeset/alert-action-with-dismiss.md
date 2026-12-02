---
'@autoguru/overdrive': minor
---

Alert: allow `action` together with `dismissible` or `onRequestClose` under
`appearance="detail"`. The action keeps its slot beside the body copy and the
close control follows it at the end of the row. Dismiss-only call sites are
unchanged.

Two things move in a detail alert that has an action, with or without a close
control. Beside copy taller than a title and two lines, the action now sits near
the top of the alert, level with the start of the copy, where it used to sit at
the middle of the paragraph. With no title, the icon and the close control now
sit on the same line as the copy and the action, where they used to sit a few
pixels above it.
