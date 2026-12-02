---
'@autoguru/overdrive': minor
---

Add FileRow component: one file in an upload list, with its type icon, name,
size, status and actions. The name leads on one line beside the actions. A name
too long for the row is cut in the middle, so its extension stays in view, and
the whole name is still read out and offered as the `title`. A row less than 360
px wide inside its padding is compact: a smaller tile, tighter gaps and a
shorter end to a cut name keep enough of the name in view to recognise it. The
size and the status share one quieter line under the name, which runs the width
of the row. The icon spans the two lines and the action buttons are centred on
the name. A file being worked on draws the progress bar when `progress` is
known, with `statusText` after it for the figure, and a turning ring when it is
not. A finished file gets a tick, and a failed one a warning and a tinted icon.
With a few words of status the row keeps the same height across its five
statuses (`queued`, `uploading`, `processing`, `complete`, `error`), so a list
of files does not move as they progress. A long status is never cut: it wraps
and the row grows. The action slot is as wide as its buttons and never narrower
than one; while it is empty the name runs on into it. The progress bar is
exposed as a `progressbar`, and the outcome (complete or failed) is announced
from a polite live region. All copy comes from props. Import it from
`@autoguru/overdrive/components/FileRow`.
