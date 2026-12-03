---
'@autoguru/overdrive': patch
---

Avatar: an image that loads after the avatar is drawn now fades in over the
fallback (`animation.duration.medium`, opacity only) instead of appearing in one
frame, so a list of avatars loading at different times no longer flickers. An
image the browser already holds is there from the first paint. The image is
clear until it has loaded, so a large image no longer paints in part over the
initials. Under `prefers-reduced-motion: reduce` it appears at once.
