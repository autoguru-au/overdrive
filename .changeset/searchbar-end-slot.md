---
'@autoguru/overdrive': minor
---

**SearchBar**: add an `endSlot` prop for controls at the end of the bar, such as
a dictation button and a send button. The slot keeps room for two controls, so
the input is the same width whether the slot holds two, one or none. A press in
the slot stays with the controls there and does not focus the input. Without the
prop the bar looks and behaves as before; its root element now also carries
`data-od-component="search-bar"`, which a DOM snapshot of a `SearchBar` will
pick up.
