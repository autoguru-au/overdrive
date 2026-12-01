---
'@autoguru/overdrive': minor
---

Add an optional `label` prop to `DividerLine`.

`label` places text in the middle of the divider with a rule on either side, for
separators such as "or sign in with a password". It takes any `ReactNode`, so
the copy arrives translated from the caller; the component holds no text of its
own. The label is set as a `Badge` sets its label: small, medium weight,
uppercase and lightly tracked, in the secondary text colour. The rules follow
the existing `size` prop and share the free space equally. With no `colour` they
take the theme's border colour, so they match the borders of the fields and
cards around them; pass `colour` to change it. Long copy wraps between the rules
in at most 70% of the divider, so the rules keep some length, and a word too
long for a line breaks at a syllable where the browser can hyphenate the
language. It works with `isVertical` too, as rule, label, rule in a column; keep
that label short.

With a label, `className` and `space` apply to the element that holds the label
and both rules. A labelled divider is as tall as its label's line, so set the
label from the first render.

The label is plain text to assistive technology and the two rules are
`aria-hidden`. `DividerLine` still sets no role, with or without a label.

A divider with no `label` renders exactly the markup it did before.

`DividerLine` also accepts `testId` now, like the rest of the library, and sets
a `displayName`.
