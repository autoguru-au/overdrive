---
'@autoguru/overdrive': patch
---

LoadingBox: design pass over the text placeholder props.

- A stack of `lines` now ends short. The last line is two thirds as wide, the
  way a paragraph ends.
- `borderRadius` on a LoadingBox with `lines` rounds each line. It used to go to
  the wrapper, where it showed nothing. A `textLine` bar keeps its rounded ends
  too.
- A `textLine` bar stays near the height of the letters at every text size. It
  used to thin to a 4px rule in the smallest text and grow into a block in the
  largest. Body text sizes are unchanged.
- The blink stops for people who ask their system for less motion
  (`prefers-reduced-motion: reduce`). The placeholder holds still at full
  strength. Nothing changes for anyone else.
