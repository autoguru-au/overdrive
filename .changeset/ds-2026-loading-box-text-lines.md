---
'@autoguru/overdrive': minor
---

LoadingBox: add three opt-in props for text placeholders.

- `textLine` makes the placeholder one line of the surrounding text tall, so it
  sits in a `Text` or `Heading` the way the loaded text will.
- `lines` stacks several placeholder lines, spaced by the `2` space token.
- `statusLabel` makes the box a `status` region with the label as visually
  hidden text.

With these props unset, LoadingBox renders exactly as before.
