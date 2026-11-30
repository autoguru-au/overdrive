---
'@autoguru/overdrive': minor
---

Add opt-in `family` and `tabularNums` props to `Text`, and to the `typography`
and `textStyles` style functions.

- `family` takes `sans` or `mono` and sets the theme's `typography.fontFamily`
  or `typography.fontFamilyMono` stack. Unset, the font is inherited as before.
- `tabularNums` sets `font-variant-numeric: tabular-nums`, so digits share one
  width: figures align in columns and a changing number does not shift what sits
  beside it. It needs a font that has tabular figures (OpenType `tnum`). The
  AvertaStandard web font of the base theme has none, so there use
  `family="mono"` for aligned figures.

```tsx
<Text family="mono">1FTFW1ET5DFC10312</Text>
<Text tabularNums>{formattedTotal}</Text>
```

Both are additive. With neither prop set, the class list and the rendered markup
are unchanged. The props are typed by the new `TypographyFontProps` interface,
importable from `@autoguru/overdrive/styles/typography` (or read them off
`TextProps`). `TypographyProps` and `TextStylesProps` are unchanged, so
`Heading` and `TextLink` do not accept the new props.
