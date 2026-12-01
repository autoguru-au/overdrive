---
'@autoguru/overdrive': minor
---

ProgressBar: add opt-in `aria-label` and `aria-labelledby` props. Passing either
exposes the bar as `role="progressbar"` with `aria-valuenow` (the value as a
whole percent), `aria-valuemin` and `aria-valuemax` (0 to 100). Without a label
the bar stays decorative, as before. A labelled bar whose value is `NaN` reports
no `aria-valuenow` and shows an empty track.

ProgressBar and ProgressBarGroup: add `testId`.

Nothing changes unless a new prop is set: the markup, the class names and the
look of existing bars are the same.
