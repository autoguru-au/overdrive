# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with
code in this repository.

## Project Overview

Overdrive is AutoGuru's React component library and design system, built with
React 19+, TypeScript, Vanilla Extract for styling, and Storybook for component
documentation. The library provides a comprehensive set of accessible, reusable
UI components.

## Common Development Commands

### Package Manager

Bun is the package manager and script runner; Node stays the runtime for the
tools. Install with `bun ci` (Bun 1.4.5 or later, pinned in `packageManager`);
use `bun install` only when changing dependencies. Run the Vitest suite with
`bun run test`, not `bun test`: `bun test` is Bun's own test runner, used only
by `bun run test:compiled`.

**Bun 1.4.5 or later is required: run `bun upgrade` first.** Older Bun can't
read `bun.lock`, ignores it, re-resolves every dependency and rewrites the
lockfile. Nothing blocks it locally; CI's `Check bun.lock` step catches the
rewrite before merge. `bun ci` fails cleanly on older Bun and leaves `bun.lock`
untouched. Check with `bun --version`.

### Building and Quality Checks

- `bun run build` - Build the library for distribution
- `bun run format` - Format code with Prettier
- `bun run lint` - Run ESLint and TypeScript checks

### Key Testing Commands

- `bun run test run ComponentName` - Run specific component tests
- `bun run test run ComponentName -u` - Update snapshots if needed
- `bun run test:a11y` - Run accessibility tests via Storybook

### Storybook

- `bun run storybook:build` - Build static Storybook
- `bun run chromatic` - Run visual regression tests with Chromatic

### Single Test Execution

Use Vitest's pattern matching: `bun run test ComponentName` or
`bun run test path/to/test.spec.tsx`

Note: The Vitest configuration uses the modern `test.projects` field in
`vite.config.ts` for workspace configuration, replacing the deprecated
`vitest.workspace.ts` file.

## Architecture, Design System Rules, Testing Strategy and Code Quality Standards

Key requirements:

- Fix all ESLint and TypeScript errors before committing
- Use JSDoc comments on props and consistent naming conventions
- No hardcoded values - use design tokens only

**For complete design system rules, patterns, and best practices, testing
guidelines, accessibility requirements, and Storybook patterns see
[AGENTS.md](./AGENTS.md)**

## Checking a Component Against the Checklist

Run the `od-best-practice` skill to check a component against the four-section
OD checklist (code quality, props and data attributes, accessibility, Storybook
coverage). It fixes the mechanical problems and reports the ones needing
judgement. It is a helper, not a gate - it blocks nothing. See
[od-best-practice](./.claude/skills/od-best-practice/SKILL.md).

To also apply the judgement calls, use `/od-best-practice-fix <ComponentName>`.
It confirms with you individually on anything breaking for MFEs - prop
renames/removals, cascade changes, focus and accessibility-tree changes - and
reports the changeset severity the change actually earns. See
[od-best-practice-fix](./.claude/commands/od-best-practice-fix.md).

## Vanilla Extract Sprinkles Reference

For comprehensive documentation on the `sprinkles` utility system, see
[sprinkles.md](./.claude/commands/sprinkles.md).
