---
'@autoguru/overdrive': minor
---

Add opt-in `family` and `tabularNums` props to `Text`, and to the `typography`
and `textStyles` style functions.

- `family` takes `sans` or `mono` and sets the theme's `typography.fontFamily`
  or `typography.fontFamilyMono` stack. Unset, the font is inherited as before.
  Mixing the two families inline on one line can make that line taller by the
  difference in the fonts' metrics.
- `tabularNums` sets `font-variant-numeric: tabular-nums`, so digits share one
  width: figures align in columns and a changing number does not shift what sits
  beside it. It needs a font that has tabular figures (OpenType `tnum`).
  AvertaStandard, the font of the themes shipped today, has none, so there the
  figures are unchanged until the font carries them. Set figures in the default
  family with `tabularNums`. Keep `family="mono"` for identifiers, and for
  figures that are compared digit by digit.

```tsx
<Text family="mono">1FTFW1ET5DFC10312</Text>;

// figures: the default family, with tabular figures where the font has them
<Text tabularNums>{formattedTotal}</Text>;
```

Both are additive. With neither prop set, the class list and the rendered markup
are unchanged. The props are typed by the new `TypographyFontProps` interface,
importable from `@autoguru/overdrive/styles/typography`. `TypographyProps` and
`TextStylesProps` are unchanged, so `Heading` and `TextLink` do not accept the
new props.
