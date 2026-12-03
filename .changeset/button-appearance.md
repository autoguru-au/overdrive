---
'@autoguru/overdrive': minor
---

Button: add an opt-in `appearance` prop for the DS-2026 design.

`appearance` takes `solid`, `outlined` or `ghost`. It applies to `variant`
`primary` and `danger` (`solid`, `outlined`) and `secondary` (`outlined`,
`ghost`), and reads the `color.button.*` tokens, with separate hover and pressed
colours. Under `appearance` the button uses the 2026 type (`p1` on medium, `p2`
below), `semiBold`, `radius.small` (`radius.xsmall` on xsmall; `rounded` still
makes a pill) and `elevation.z1` on solid. Heights are 48px, 36px and 28px, so
medium still lines up with inputs. The loading spinner takes the label colour,
and disabled keeps the 30% fade.

Without `appearance` nothing changes: the seven variants, the 48px medium
height, weight 500 and `size[4]` stay as they are. `ButtonAppearance` is
exported. `outlined` and `minimal` are marked deprecated in favour of
`appearance`, and still work.

`colorOverrides`: the solid primary hover and pressed colours now stop deepening
where the label would drop below 4.5:1 on them, so a bright brand under dark
text keeps a readable press state.
