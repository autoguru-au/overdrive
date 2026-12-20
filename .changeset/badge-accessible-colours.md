---
'@autoguru/overdrive': minor
---

Badge: the filled looks (`standard` and `inverted`) now take their colours from
the semantic tokens of Design System 2026, so every label reaches at least 4.5:1
against its fill. Yellow and green had failed: a white label on yellow was 2.2:1
and on green 2.8:1. Yellow badges now carry a dark red label, and inverted
badges use the matching `text` token on a `backgroundSubtle` fill. Every filled
badge changes colour; the props do not change. The outlined look does not
change.
