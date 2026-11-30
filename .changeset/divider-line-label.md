---
'@autoguru/overdrive': minor
---

Add an optional `label` prop to `DividerLine`.

`label` places text in the middle of the divider with a rule on either side, for
separators such as "or sign in with a password". It takes any `ReactNode`, so
the copy arrives translated from the caller; the component holds no text of its
own. The label is set small, bold and uppercase, in the secondary text colour.
The rules follow the existing `colour` and `size` props, share the free space
equally and keep a short visible length when long copy wraps between them. It
works with `isVertical` too, as rule, label, rule in a column; keep that label
short.

With a label, `className` and `space` apply to the element that holds the label
and both rules. A labelled divider is as tall as its label's line, so set the
label from the first render.

The label is plain text to assistive technology and the two rules are
`aria-hidden`. `DividerLine` still sets no role, with or without a label.

A divider with no `label` renders exactly the markup it did before.

`DividerLine` also accepts `testId` now, like the rest of the library, and sets
a `displayName`.
