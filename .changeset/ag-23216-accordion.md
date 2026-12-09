---
'@autoguru/overdrive': minor
---

Accordion: a new component for a stack of sections that expand and collapse. It
has four parts: `Accordion`, `AccordionItem`, `AccordionHeader` and
`AccordionPanel`, and an optional `AccordionFooter`. It follows the WAI-ARIA
accordion pattern. Each header is a heading that holds one button, and the panel
comes directly after that heading. More than one item can be open at once by
default. Use `allowsMultipleExpanded={false}` to open one item at a time. A
collapsed panel stays mounted but is `hidden`, so find-in-page can open it. It
has the DS-2026 `card` and `flush` styles, a `description` and a `trailing` slot
in the header, a "Show" / "Hide" cue and an optional "Expand all" button.
`actions` on `AccordionHeader` puts buttons or links in the header row, before
the caret, outside the heading and its button, so they do not toggle the item.
Under `prefers-reduced-motion: reduce` it opens and closes at once.
