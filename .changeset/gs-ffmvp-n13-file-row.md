---
'@autoguru/overdrive': minor
---

Add FileRow component: one file in an upload list, with its type icon, name,
size, status and actions. The name leads, beside the icon and the actions, and
is shown in full on up to three lines. The size and the status share one quieter
line under it, which runs the width of the row. A file being worked on draws the
progress bar when `progress` is known, with `statusText` after it for the
figure, and a turning ring when it is not. A finished file gets a tick, and a
failed one a warning and a tinted icon. With a few words of status the row keeps
the same height across its five statuses (`queued`, `uploading`, `processing`,
`complete`, `error`), so a list of files does not move as they progress. Copy is
never cut to keep it there, so a long status wraps and the row grows. The action
slot is as wide as its buttons and never narrower than one. The progress bar is
exposed as a `progressbar`, and the outcome (complete or failed) is announced
from a polite live region. All copy comes from props. Import it from
`@autoguru/overdrive/components/FileRow`.
