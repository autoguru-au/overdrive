---
'@autoguru/overdrive': minor
---

Add DictationButton component: the microphone toggle for dictating into a text
field, in `idle`, `listening`, `processing` and `unavailable` states and three
sizes.

It is presentation only. It reports a press through `onPress` and never touches
the speech API, so the caller owns recognition, permission and language. The
accessible name arrives through the required `label` prop; the component holds
no copy of its own.

The button is the same fixed square in every state: the four state icons share
one cell and cross-fade, and the listening ring is painted outside the box
without taking part in layout. Under `prefers-reduced-motion` the ring is not
shown and the spinner holds still.
