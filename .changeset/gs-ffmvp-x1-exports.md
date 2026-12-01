---
'@autoguru/overdrive': minor
---

Export the new components from the package root: `ActionCard`, `ActivityBadge`,
`Avatar`, `Breadcrumbs` and `BreadcrumbItem`, `CopyButton`, `CopyField`,
`DescriptionList` and `DescriptionListItem`, `EmptyState`, `Field`,
`FileDropZone`, `FileRow`, `SideNav`, `SideNavItem` and `SideNavSection`,
`StageStatusList` and `StageStatusItem`, and `StatTile`, with their prop types.
Also export the `StepProgressCompletedIndicator` and `TypographyFontProps`
types. Because `@autoguru/overdrive/compiled` is built from these exports, it
now includes these components and their styles too. The deep imports keep
working.
