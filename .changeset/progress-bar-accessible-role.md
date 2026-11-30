---
'@autoguru/overdrive': minor
---

ProgressBar: add opt-in `aria-label` and `aria-labelledby` props. Passing either
exposes the bar as `role="progressbar"` with `aria-valuenow`, `aria-valuemin`
and `aria-valuemax` (0 to 100); without a label the bar stays decorative, as
before. Also add `testId`.

ProgressBar now meets WCAG 1.4.11 non-text contrast, which changes its look:

- The track has a gray500 border inside its box. The box keeps its height; the
  fill loses the border width at top and bottom.
- The default green fill moves from green500 (1.77:1) to green800 (4.38:1 on the
  track). The `yellow` fill stays below 3:1, as no yellow in the palette reaches
  it; show the value as text beside it.
- The bar and its fill stay visible in forced colours mode.
- The fill moves with `transform` rather than `width`, the movement stops under
  `prefers-reduced-motion: reduce`, and the inline width style is gone.
- The bar shows whole percents. Any value above 0 shows at least 1% and any
  value below 1 at most 99%. `NaN` shows an empty bar (it used to fill the bar).

ProgressBarGroup: add `testId`. The inline grid style is gone. Long row labels
now wrap within 40% of the width so the bars keep room. A group given only
`prefixLabels`, only `suffixLabels` or neither no longer renders empty label
cells, which put the bars and labels out of line; a group with no labels now
spaces its bars by the row gap alone.
