---
'@autoguru/overdrive': patch
---

**StandardModal, MinimalModal**: the dialog and its parts are plain `div`
elements, so an open modal adds no `banner`, `main` or `contentinfo` landmark to
the page and the `dialog` role sits on an element that allows it
