---
'@autoguru/overdrive': patch
---

Positioner: an open popover, tooltip or menu now places itself again when its
trigger or itself changes size, for example once a web font has loaded and
redrawn a label. Before, it was placed only when it opened, on a scroll or a
window resize, or when it rendered, so a size change in between left it off its
trigger. It watches both with a `ResizeObserver` while open and stops when it
closes.
