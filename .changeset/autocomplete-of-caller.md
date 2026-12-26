---
'@autoguru/overdrive': patch
---

Inputs: the `autoComplete` that you pass reaches the field

`TextInput`, `TextAreaInput`, `NumberInput`, `SelectInput` and `ColourInput`
wrote `autocomplete="off"` over any value they were given. `off` is still the
default, and what you pass now wins, as it already did in `AutoSuggest`.

A field that already passes a value, such as `email` or `organization`, starts
to offer autofill with this version.
