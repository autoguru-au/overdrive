---
'@autoguru/overdrive': patch
---

FileRow: a file that completes while its bar shows keeps the bar until it has
filled to the end, then the outcome fades in where the bar was and its tick
grows in, 350 ms in all. A failure fades in without filling the bar. The row
keeps its height, and the outcome is announced once the bar has finished. A row
first drawn with an outcome, and every row under
`prefers-reduced-motion: reduce`, shows the outcome at once, as before.
