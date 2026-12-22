---
'@autoguru/overdrive': major
---

**StandardModal, MinimalModal**: the dialog and its parts are now plain `div`
elements, so an open modal no longer adds page landmarks

This changes the DOM and the accessibility tree, which MFEs can see. No prop
changes, and the modals look and behave the same. `Modal` is not affected.

| Part                           | Before                        | Now                   |
| ------------------------------ | ----------------------------- | --------------------- |
| Dialog, both modals            | `<article role="dialog">`     | `<div role="dialog">` |
| Title bar, `StandardModal`     | `<header>`                    | `<div>`               |
| Body, both modals              | `<main>`                      | `<div>`               |
| `footer` slot, `StandardModal` | `<footer role="contentinfo">` | `<div>`, no role      |

The dialog keeps `role="dialog"`, `aria-modal` and `aria-labelledby`. The
`banner`, `main` and `contentinfo` landmarks inside the modal are gone, so
screen reader users no longer meet a second set of page landmarks.

**To migrate**, search your code, tests and end-to-end scripts for anything that
finds a modal's parts by `article`, `header`, `main`, `footer`, `banner` or
`contentinfo`:

- Find a `StandardModal` by its role and title:
  `getByRole('dialog', { name: 'Add asset' })`.
- Find a `MinimalModal` by its role alone: `getByRole('dialog')`. It has no
  accessible name, before or after this change.
- Find the title, body or footer by its content within the dialog, for example
  `within(dialog).getByRole('button', { name: 'Save' })` instead of
  `getByRole('contentinfo')`.
- In CSS, replace selectors such as `article[role='dialog']` with
  `[role='dialog']`, and style your own body and footer content through a class
  you put on it, not through `main` or `footer`.
- Update snapshots that include an open modal.

If you use neither these elements nor these landmarks, there is nothing to do.
