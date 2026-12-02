---
'@autoguru/overdrive': patch
---

Field: the label and description now sit a little further from the control, so
they read as one block that belongs to it. A required or optional indicator
moves to a new line together with the last word of the label and is never left
on a line of its own; the control's accessible name does not change. Where the
browser can hyphenate the page's language, a word of 20 letters or more that is
too long for the field breaks between syllables with a hyphen. The description
avoids a one-word last line where the browser supports `text-wrap: pretty`.
