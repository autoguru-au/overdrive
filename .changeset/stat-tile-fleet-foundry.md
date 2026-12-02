---
'@autoguru/overdrive': minor
---

Add `StatTile`, a tile for one figure with its name: a count, a total, an
average.

- `label` and `value` are required. `value` arrives already formatted for the
  user's locale and asks the font for tabular figures. The default theme's font,
  Averta, has none, so its digits stay proportional for now. Every word arrives
  through props, so the component holds no copy to translate.
- `unit` sits after the value, a space apart, in smaller type.
- `delta` shows how the figure changed: `trend` (`up`, `down` or `flat`) points
  the arrow and `tone` (`positive`, `negative` or `neutral`, the default) picks
  the colour. They are separate because a falling cost is good news. The arrow
  is hidden from assistive technology, so `delta.text` carries the meaning.
  Leave `trend` out and no arrow is drawn, for a delta that is still loading.
- `caption` is a line of supporting copy, the quietest line of the tile.
- The figure leads: it is the largest, heaviest line, with its name set quietly
  above it. Only the lines that are passed take up room.
- Tiles placed straight into a CSS grid, with nothing else in it, share their
  lines across each row of the grid, so the figures line up even where one label
  wraps. Anywhere else a tile keeps to itself.
- There is no loading prop: pass a placeholder as `value`, such as a
  `LoadingBox` in an inline-block wrapper, and as `delta.text`, and the tile
  stays still when the figures arrive.
- `as` is `div` (default), a group named by its label, or `li` for a tile in a
  list of figures.

Additive: a net-new component that uses semantic tokens only. Until it is added
to the barrels it is reachable at `@autoguru/overdrive/components/StatTile`
only, and is not part of `@autoguru/overdrive/compiled`. Nothing existing
changes.
