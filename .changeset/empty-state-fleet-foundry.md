---
'@autoguru/overdrive': minor
---

Add `EmptyState`, the block that stands in for content that is not there: a list
with no items yet, a search with no results, a panel waiting on its first
upload.

- `heading` is required and renders a real heading; `headingLevel` (`h2`, `h3`
  or `h4`, default `h2`) sets the element without changing the look.
- `icon` leads the empty state with an Overdrive icon on a soft disc. `media`
  takes its place when you have an illustration, in a fixed square per `size`,
  so an image that loads late moves nothing. Both are hidden from assistive
  technology, unless the element passed to `media` carries `aria-label`,
  `aria-labelledby` or a non-empty `alt`.
- `description` and `actions` are optional. The copy keeps to a short, centred
  measure. Actions sit side by side while they fit and stack at one shared width
  when they do not. Every word arrives through props, so the component holds no
  copy to translate.
- `size` is `standard` (default) or `compact`.
- The root fills and centres itself in a flex or grid container that stretches
  its items, and takes a `min-block-size` through `className`, so the space of
  the content it replaces can be reserved.

Additive: a net-new component that uses semantic tokens only. Until it is added
to the barrels it is reachable at `@autoguru/overdrive/components/EmptyState`
only, and is not part of `@autoguru/overdrive/compiled`. Nothing existing
changes.
