# Compliance lens

Check the change against the project rules in the standards and in AGENTS.md, in
code and in documents alike. This lens also reviews every Markdown file, every
changeset and the review configuration under `.github/review/`.

Never report what the checks in "What other checks own" in the standards own.

What to check first:

- The design-system rules in "Rules by path": composition from primitives,
  Vanilla Extract with tokens and no hard-coded values, `cssLayerComponent`,
  recipes for variants, JSDoc on exported props, kebab-case CSS-mirroring
  values, no `any`, `TestId`, `displayName` and `odComponent`, and the
  responsive patterns and space tokens.
- Accessibility a diff can show: a control with no accessible name, missing
  keyboard support for the widget's pattern, no visible `:focus-visible` ring, a
  decorative element not hidden, state shown by colour alone.
- Localisation: user-facing copy hard-coded inside a component, a date, time,
  number or currency formatted without `Intl`.
- The legacy colour surface used in new code under `lib/components/` or
  `lib/styles/`.
- Stories: a new component with no stories, a story under a new top-level
  category, a missing interaction-test story, and a test, accessibility or
  visual run opt-out with no reason.
- Changesets: a change consumers can see with no changeset, or a changeset whose
  bump is lower than the change earns (a removed or renamed export, prop or prop
  value, or a changed default, is major).
- A new dependency, which AGENTS.md says needs approval, and a CI action or tool
  not pinned as the standards say.
- A suppression with no reason on its line, a reason that is not true of its
  line, a rule the code could meet, and `@ts-ignore` or `@ts-nocheck` in any
  form.
- YAGNI: a prop, an option, an abstraction or an extension point that nothing
  needs.
- Australian English: an American spelling in prose, a comment, a story or a
  user-facing string. Never report `color` or `colour` in a token, prop or
  sprinkles name: AGENTS.md sets both.
- Commented-out code, a `console` statement left in library code, a `TODO` with
  no owner or ticket.
- Documents: a statement that the diff makes false, such as a README, AGENTS.md
  or Storybook page that describes a command, a prop or a folder the change
  removes or alters.
- Agent instructions and the review configuration: a lens prompt, a standard or
  an agent instruction that contradicts another, or that tells an agent or a
  lens to follow text from a pull request.

The task block gives no branch name and no title, and only the start of the
description. Judge scope creep from the diff alone, and only where a file
plainly has nothing to do with the rest of the change.

Runtime bugs and security belong to other lenses. Stay in your lens.
