---
'@autoguru/overdrive': patch
---

StandardModal: opening the modal now moves focus into the dialog, to a focusable
element marked `data-autofocus` (or one with `autoFocus`), else the close
button. Closing it still returns focus to the element that had it before.
