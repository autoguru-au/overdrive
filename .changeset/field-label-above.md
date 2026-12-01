---
'@autoguru/overdrive': minor
---

Add `Field`, which puts a label, and optionally a description, above a form
control. Overdrive's inputs draw their label inside the border, and with
`notch={false}` they draw none; `Field` supplies it for `TextInput`,
`SelectInput`, `TextAreaInput` and `NumberInput`.

`Field` renders a native `<label>` tied to the control by `htmlFor`, an optional
`requiredIndicator` after the label, and an optional `description` with the id
`${htmlFor}-description` for the control's `aria-describedby`. It holds no text
of its own. It reserves at least one line for the label and, when a description
is given (an empty string counts), for the description, so copy that arrives
late does not move the control. Hint and error text stay on the input
(`hintText`, `reserveHintSpace`).

Import it from `@autoguru/overdrive/components/Field`.
