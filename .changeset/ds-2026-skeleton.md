---
'@autoguru/overdrive': minor
---

Add Skeleton component (DS-2026): large/small/circle loading placeholders with
1–2 lines.

A skeleton holds the space of content that is still loading. Size it to that
content with `width` and `height` (space tokens or CSS lengths); without a
height it sits in a line of text and takes that line's height. A labelled
skeleton is a busy `status` region; pass `label=""` to make one decorative. The
shimmer runs only when motion is allowed.

Import it from `@autoguru/overdrive/components/Skeleton`.
