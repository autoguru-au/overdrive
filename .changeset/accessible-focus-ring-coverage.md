---
'@autoguru/overdrive': minor
---

The `accessibleFocusRing` opt-in now reaches more rings:

- A nested provider sets its own ring. Leaving the prop off there keeps the
  legacy ring, and its portals follow it.
- Popovers (the DatePicker and DateField calendar, and PopoverTrigger content)
  and portals with `noThemedWrapper` take the accessible ring. It never goes on
  `document.body`, so another app on the page that did not opt in keeps its
  ring.
- A focus ring takes the colour of the ground it is drawn on, not the fill of
  the control. ToggleButtons, DateField and TimeField on dark grounds now reach
  3:1. TextLink keeps its own ring for now.
- Accordion, StackedBarChart, DonutChart and the DataTable scroll region use the
  shared ring. Accordion cards, and the hover and disabled fills of its headers,
  take the ring for light grounds, so they reach 3:1 inside a dark section.
- Fills from the deprecated `backgroundColour` sprinkle, which
  `useAttachedBoxes` uses, switch the ring like `backgroundColor` fills do.

`useTheme()` now returns `focusRingClass`, for containers you portal yourself:
apply it next to `themeClass` and `overrideStyles`. Without the prop, nothing
changes.
