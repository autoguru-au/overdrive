---
'@autoguru/overdrive': patch
---

Paint-only colour fades where a state changes on screen: the StepProgress step
that becomes current takes its fill, ring and ink over
`animation.duration.medium`; the FileDropZone badge takes its drag colours as it
lifts (`short`); an ActivityBadge whose status changes fades its dot and halo to
the new colour (`short`). Nothing moves, and the first paint is unchanged.
