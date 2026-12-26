---
'@autoguru/overdrive': major
---

Inputs: a screen reader now hears the hint, the error and that a field is wrong

This changes the accessibility tree, which MFEs can see: inputs gain
`aria-describedby` and `aria-invalid`, and the `DateInput` group gains a name.

**To migrate**, update your snapshots of these inputs, and remove the id and the
`aria-describedby` wherever you tie `hintText` to its field by hand today.

- `hintText` is the description of its control in `TextInput`, `TextAreaInput`,
  `NumberInput`, `SelectInput`, `ColourInput`, `DateInput` and `AutoSuggest`. An
  `aria-describedby` that you pass is kept and is read first, so a hint you tie
  by hand is read twice until you remove the tie.
- A field that is drawn in its error colours has `aria-invalid="true"`. An
  `aria-invalid` that you pass wins.
- `DateInput` gives its `label` to the group of segments as its name.

No prop changes and nothing looks different. The numbers in the ids that React
makes can shift in snapshots.
