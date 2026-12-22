---
'@autoguru/overdrive': minor
---

Badge: add an opt-in `uppercase` prop. It defaults to `true`, so existing badges
look exactly as before. Pass `uppercase={false}` to show the label in the case
it was given, with no added letter-spacing, in bold at the newer sizes: `small`
is 12px type and 20px tall, `standard` 14px and 22px, `large` 16px and 32px. The
neutral, blue and red fills also move to stronger semantic colours, and every
colour meets WCAG AA text contrast in both filled looks.
