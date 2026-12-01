# Test-quality lens

Judge whether the changed tests are well written and worth having. Unit tests
are Vitest (`*.spec.*`, under jsdom, with `lib/test/vitest.setup.ts`), the
compiled entry is tested under `bun test` in `test/bun/`, and each component's
primary test is a Storybook story's `play` function (AGENTS.md, "Testing &
Storybook"). In a story file, judge the `play` functions, their `step`s and the
story's test tags; the rest of the story belongs to the other lenses. Zero
findings is a valid and expected outcome.

Report each concrete problem as a finding on the test that has it:

- A test that would still pass if the behaviour it names broke: no assertion, a
  tautological assertion, an assertion on a mock's own return value, an
  assertion that cannot fail, a `play` function that interacts but never
  `expect`s.
- A test name or a `step` name that its assertions do not verify.
- A test switched off or let fail: `.skip`, `.only`, `.todo`, `.fails`, `skipIf`
  or `runIf`, a test that returns early, and a story tagged `skip`, `beta` or
  `!test` with no reason.
- A query by test ID where a role, a label or text exists, `getByRole` in a
  `play` function where AGENTS.md asks for `getAllByRole(...)[0]`, and
  `fireEvent` where `userEvent` applies.
- A snapshot of a whole rendered tree where a few exact assertions would pin the
  behaviour, a snapshot updated in the same change as the behaviour with nothing
  else checking that behaviour, and a snapshot file changed with no test change
  that explains it.
- A test that depends on another test's state, on the order of the run, on real
  time, on the time zone or on the network. CI runs with
  `TZ=Australia/Brisbane`; a date test that passes only there is a finding.
- A sleep where the test should wait for a condition (`waitFor`, `findBy`).
- A mock that replaces the code under test, so the test proves only the mock.
- A fixture or helper that no test reads.

Files under a `test/` folder that are not tests are fixtures and helpers. Judge
them only for whether a test uses them and whether they hold a secret or a
personal value. A change to a test setup file is judged for what it hides from
every test.

Coverage is not yours. Defects in the code under test belong to the bugs lens.
Stay in your lens.
