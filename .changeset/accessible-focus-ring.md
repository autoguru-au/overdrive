---
'@autoguru/overdrive': minor
---

OverdriveProvider: a new opt-in `accessibleFocusRing` prop gives the shared
focus ring a colour that reaches 3:1 (WCAG 1.4.11) on every light and dark
ground. The ring reads two new tokens, `color.focus.ringOnLight` and
`color.focus.ringOnDark`, and switches between them on painted surfaces the same
way links do. A `linkColor` brand override still colours the ring. Where the
brand cannot reach the contrast, the ring keeps the theme's own compliant
colour. `OverdriveLiteProvider` takes the same prop, and portals carry it.

When the prop is not set, the ring keeps the theme's link colour, so existing
apps do not change. The base theme's ring is 2.22:1 on white today, so MFEs
should opt in.
