---
'@autoguru/overdrive': patch
---

Motion token sweep and reduced-motion guards. Every transition or animation that
ran for 100, 150, 200 or 300 ms now reads `animation.duration.quick`, `short`,
`medium` or `long` (same values; no visual change), and two literal
`cubic-bezier(0, 0, 0.2, 1)` curves read `animation.easing.decelerate`. Movement
that still ran under `prefers-reduced-motion: reduce` now stops there, while
colour fades stay: the Button press shrink, the CheckBox tick and Radio dot
hover shrink, the Switch handle slide, the TextLink icon, StickyBox's pop,
HorizontalAutoScroller's item scale, the Table sort arrow's flip, the input
label's float and its notch, and the ProgressBar fill's sweep. Indeterminate
progress (ProgressSpinner, LinearProgressIndicator) and SliderProgress's
countdown keep moving, as they carry the information.
