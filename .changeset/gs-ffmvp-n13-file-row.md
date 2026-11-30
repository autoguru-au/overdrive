---
'@autoguru/overdrive': minor
---

Add FileRow component: one file in an upload list, with its type icon, name,
size, status and actions. The row keeps the same height across its five statuses
(`queued`, `uploading`, `processing`, `complete`, `error`), swaps the status
text and the progress bar inside one cell, and reserves the action slot, so a
list of files does not move as they progress. The progress bar is exposed as a
`progressbar`, and the outcome (complete or failed) is announced from a polite
live region. All copy comes from props. Import it from
`@autoguru/overdrive/components/FileRow`.
