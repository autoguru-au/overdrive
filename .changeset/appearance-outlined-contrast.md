---
'@autoguru/overdrive': patch
---

Button: the primary `appearance="outlined"` label now reads at 4.5:1 on the page
and on its hover and pressed fills.

It takes a new token, `color.button.primary.outlined.label` (green900 in base).
Base's green800 fell to 4.36:1 on hover and 4.09:1 on pressed. Under
`colorOverrides` the label is the brand where it already reads on all three, and
otherwise the brand shaded until it does, so a bright brand no longer draws an
illegible label. `color.button.primary.outlined.text` and the legacy `outlined`
button are unchanged.
