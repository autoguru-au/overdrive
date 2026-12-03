---
'@autoguru/overdrive': patch
---

Modal, StandardModal and MinimalModal now play their entrance. The dialog fades
in as it grows from 95% to full size, and the backdrop fades in under it, over
the `medium` duration. The entrance used to be skipped, so the modal appeared in
one frame. People who ask for less motion get the fade without the growth. The
exit fade, and the unmount that follows it, now take 200ms instead of 300ms.
