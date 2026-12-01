---
'@autoguru/overdrive': minor
---

**StepProgress**: add an opt-in completed tick and vertical group labels.

- `completedIndicator="tick"` swaps the number of every step behind `activeStep`
  for a green tick on a tinted circle ringed in green, the way `StageStatusList`
  draws a finished stage. With `onDark` it is a white tick on a solid green
  circle. The default, `number`, keeps today's look, where a completed step is
  drawn like an upcoming one. The circle keeps its size, so moving through the
  flow shifts nothing. A tick that replaces a number fades in as it grows to
  size, except under `prefers-reduced-motion: reduce`.
- `completedLabel` is the completed state in words for assistive technology. It
  is not drawn. Pass translated text with the tick; the component has no English
  default.
- `groupLabels` puts a label above the first step of each group in the
  `vertical` layout, keyed by 1-based step number:
  `groupLabels={{ 1: 'Account', 4: 'Fleet' }}`. The connector into a step that
  starts a group is left out.
- `groupLabelLevel` (`'h2'` to `'h6'`) makes each group label a real heading at
  that level, so assistive technology can list and jump between groups. Unset,
  each label is text.
- `StepProgressItem` gains the matching `completed` and `completedLabel` props.
- `activeStep` one past the last step leaves no step current, with every step
  behind it.

One visual fix that changes an existing default: in the `vertical` layout, a
step label that wraps onto a second line now starts each line at the leading
edge. It used to centre each line beside the circle, which read as broken.
One-line labels are as wide as their text, so they do not move, and labels under
the circle in the `horizontal` layout stay centred. No existing story changes.

Nothing else changes unless a new prop is set: the markup and the class names of
existing sequences are the same.
