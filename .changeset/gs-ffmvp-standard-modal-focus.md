---
'@autoguru/overdrive': major
---

StandardModal: opening the modal now moves focus into the dialog, a WCAG 2.4.3
fix. Focus lands on a focusable element marked `data-autofocus` (or one with
`autoFocus`), else the close button. Closing it still returns focus to the
element that had it before.

This changes focus on open, which MFEs can see: focus lands inside the dialog
instead of staying on the trigger, the close button shows its focus ring when
the modal is opened from the keyboard, and screen readers announce the dialog as
it opens.
