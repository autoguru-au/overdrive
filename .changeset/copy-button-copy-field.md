---
'@autoguru/overdrive': minor
---

Add `CopyButton` and `CopyField` components.

`CopyButton` writes a string to the clipboard and confirms it. It comes as an
icon-only button or a text button, with or without a border (`minimal`). It
holds the same box in both states, confirms with a green tick in a circle,
announces the confirmation through a polite live region that is always mounted,
and reverts after two seconds. The icon-only button shows its label in a tooltip
on hover and keyboard focus, and the confirmation in the same place. A text
label cut short by its container shows in full in a tooltip too. The tooltip is
drawn in a portal, so the button needs an `OverdriveProvider` above it.

`CopyField` is a `Field` label over a tinted, read-only `TextInput`, with a
bordered `CopyButton` of the same height beside it. It takes an optional
`description`, and has opt-in monospace and masked values. A long value ends in
an ellipsis. A masked field shows a fixed row of dots, so neither the value nor
its length is on show.

Neither component ships any text: every label is a required prop. A failed copy
is reported through `onCopy(false)` for the caller to surface.

Until they are added to the package barrels, import them from
`@autoguru/overdrive/components/CopyButton` and
`@autoguru/overdrive/components/CopyField`. The precompiled entry,
`@autoguru/overdrive/compiled`, is built from the barrels and does not include
them yet.
