---
'@autoguru/overdrive': minor
---

The `accessibleFocusRing` opt-in now reaches every ring:

- A nested provider sets its own ring. Leaving the prop off there keeps the
  legacy ring, and its portals follow it.
- Popovers (the DatePicker and DateField calendar, and PopoverTrigger content)
  and portals with `noThemedWrapper` take the accessible ring.
- A focus ring takes the colour of the ground it is drawn on, not the fill of
  the control. ToggleButtons, DateField and TimeField on dark grounds, and dark
  filled links on white, now reach 3:1.
- Accordion, StackedBarChart, DonutChart and the DataTable scroll region use the
  shared ring.
- Fills from the deprecated `backgroundColour` sprinkle, which
  `useAttachedBoxes` uses, switch the ring like `backgroundColor` fills do.

`useTheme()` now returns `focusRingClass`, for containers you portal yourself:
apply it next to `themeClass` and `overrideStyles`. Without the prop, nothing
changes.
