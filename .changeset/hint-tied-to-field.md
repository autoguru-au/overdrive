---
'@autoguru/overdrive': patch
---

Inputs: a screen reader now hears the hint, the error and that a field is wrong

- `hintText` is the description of its control in `TextInput`, `TextAreaInput`,
  `NumberInput`, `SelectInput`, `ColourInput`, `DateInput` and `AutoSuggest`. An
  `aria-describedby` that you pass is kept and is read first.
- A field that is drawn in its error colours has `aria-invalid="true"`. An
  `aria-invalid` that you pass wins.
- `DateInput` gives its `label` to the group of segments as its name.

Nothing looks different. If you gave the text in `hintText` an id of its own and
pointed `aria-describedby` at it, remove that id, or the text is read twice.
Snapshots of these inputs change, and so can the numbers in the ids that React
makes.
