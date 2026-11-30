---
'@autoguru/overdrive': minor
---

**StepProgress**: add an opt-in completed tick and vertical group labels.

- `completedIndicator="tick"` swaps the number of every step behind `activeStep`
  for a tick on a tinted circle. The default, `number`, keeps today's look,
  where a completed step is drawn like an upcoming one. The circle keeps its
  size, so moving through the flow shifts nothing.
- `completedLabel` is the completed state in words for assistive technology. It
  is not drawn. Pass translated text with the tick; the component has no English
  default.
- `groupLabels` puts a heading above the first step of each group in the
  `vertical` layout, keyed by 1-based step number:
  `groupLabels={{ 1: 'Account', 4: 'Fleet' }}`. The connector into a step that
  starts a group is left out.
- `groupLabelLevel` (`'h2'` to `'h6'`) makes each group label a real heading at
  that level, so assistive technology can list and jump between groups. Unset,
  each label is text.
- `StepProgressItem` gains the matching `completed` and `completedLabel` props.
- `activeStep` one past the last step leaves no step current, with every step
  behind it.

Nothing changes unless a new prop is set: the markup, the class names and the
look of existing sequences are the same.
