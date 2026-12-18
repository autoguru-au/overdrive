---
'@autoguru/overdrive': minor
---

Badge: the standard and inverted looks now take their colours from the DS-2026
semantic `color.*` tokens instead of the legacy intent colour set. Labels show
exactly as passed in, with no forced uppercase and no added letter-spacing. The
sizes follow the DS-2026 Badge, all in bold: `small` is 12px type and 20px tall,
`standard` is 14px and 22px tall, and `large` is 16px and 32px tall.

The props are unchanged, but every badge looks different: expect visual diffs
wherever Badge is used. Every colour meets WCAG AA text contrast in both looks.
