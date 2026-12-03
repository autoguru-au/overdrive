---
'@autoguru/overdrive': minor
---

Adds `animation.duration` tokens to the theme contract: `quick` (100ms), `short`
(150ms), `medium` (200ms) and `long` (300ms), the same in every theme. They are
the durations components already used, so nothing moves differently. CopyButton,
StepProgress and StageStatusList now read them, and CopyButton and StepProgress
share one `arrive` keyframe.
