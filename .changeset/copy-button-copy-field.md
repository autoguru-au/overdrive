---
'@autoguru/overdrive': minor
---

Add `CopyButton` and `CopyField` components.

`CopyButton` writes a string to the clipboard and confirms it. It comes as an
icon-only button or a text button, holds the same box in both states, announces
the confirmation through a polite live region that is always mounted, and
reverts after two seconds. `CopyField` is a labelled, read-only `TextInput` with
a `CopyButton` beside it, with opt-in monospace and masked values.

Neither component ships any text: every label is a required prop. A failed copy
is reported through `onCopy(false)` for the caller to surface.

Until they are added to the package barrels, import them from
`@autoguru/overdrive/components/CopyButton` and
`@autoguru/overdrive/components/CopyField`. The precompiled entry,
`@autoguru/overdrive/compiled`, is built from the barrels and does not include
them yet.
