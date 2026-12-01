---
'@autoguru/overdrive': minor
---

Add StageStatusList and StageStatusItem components: a vertical list of named
stages, each `complete`, `inProgress`, `waiting` or `error`, for a job the user
is waiting on. Every stage has a fixed icon box that the four status icons share
and a reserved line for its detail, so the list does not move as the stages
progress. The in-progress stage shows `ProgressSpinner`. It is an ordered list
and a polite live region: each status is text for assistive technology through
`statusLabel`, and each stage is atomic so that it is read out whole when it
changes. All copy comes from props. Import them from
`@autoguru/overdrive/components/StageStatusList`.

The `@autoguru/icons` peer dependency floor rises from `>=2.0.0` to `>=2.1.0`,
because `StarRating` already uses `StarFilledIcon`, which 2.0.x does not export.
