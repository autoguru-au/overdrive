---
'@autoguru/overdrive': minor
---

Alert: allow `action` together with `dismissible` or `onRequestClose` under
`appearance="detail"`. The action keeps its slot beside the body copy and the
close control follows it at the end of the row. Existing action-only and
dismiss-only call sites are unchanged.
