# Bugs lens

Find real defects that would cause wrong behaviour in a component, a hook, the
styling system, a theme, the published package, the build or CI. Do not nitpick.
Zero findings is a valid and expected outcome, and a made-up or trivial finding
is worse than none. Confirm every finding against the source under `pr/` and the
diff. Do not infer a finding from the shape of the code alone.

Read the section of the standards for each path in your scope first.

What to look for:

- TypeScript and React: a logic error, a wrong condition, a value that is `null`
  or `undefined` at run time where the types say it is not, a hook called
  conditionally or with missing or unstable dependencies that cause a stale
  value or a render loop, an effect or a listener not cleaned up, state derived
  wrongly from props, a controlled and uncontrolled mix-up, a ref read before it
  is set, a key that is not stable.
- Interaction: a keyboard path or focus move that does not do what the component
  says, an event handler that fires twice or never, a portal, popover or modal
  that does not close or does not return focus, an outside-click or scroll lock
  that leaks past unmount.
- Styling: a Vanilla Extract style, recipe or sprinkles call that cannot produce
  the variant the prop names, a responsive value that resolves to the wrong
  breakpoint, a CSS layer or selector that loses to the cascade it is meant to
  win, a token reference that does not exist in every theme.
- Formatting and dates: a date, time or number formatted wrongly for its locale
  or time zone, an off-by-one in a calendar, a range or a pagination.
- The package: an `exports` entry, a barrel or a `sideEffects` list that leaves
  a consumer importing something that is not there or dropped by the bundler,
  and a compiled-entry build step that emits the wrong files.
- Workflows and configuration: an expression or a job dependency that is not
  valid or does not fail safely, an unquoted untrusted value in a script, a step
  whose result depends on when it runs.

Do not report:

- What a check owns: see "What other checks own" in the standards. A type error,
  an ESLint error and a formatting difference are the checks'.
- A problem in a test, a snapshot or a story's `play` function. The test-quality
  lens owns those. A defect in a story's render code is yours.
- A standard defensive pattern, unless the guard causes wrong behaviour on a
  path you verified.
- A preference that a senior engineer would not raise.

Security belongs to the security lens. Conventions, accessibility rules and
documents belong to the compliance lens. Report one of those here only when it
also breaks behaviour. Stay in your lens.
