---
'@autoguru/overdrive': minor
---

**SearchBar**: add an `endSlot` prop for controls at the end of the bar, such as
a dictation button and a send button. In a bar at least 480px wide the slot
keeps room for two controls, so the input is the same width whether the slot
holds two, one or none. A narrower bar gives the slot only the room its controls
take and sets its text and search icon smaller, so the text beside them can be
read. A press in a slot that holds controls stays with them and does not focus
the input; a slot with nothing in it yet is still part of the bar. Beside a
slot, a placeholder or a value longer than the input ends in an ellipsis until
the input has focus. Without the prop the bar looks, behaves and renders as
before.
