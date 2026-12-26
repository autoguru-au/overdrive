import{j as e}from"./jsx-runtime-u17CrQMm.js";import{useMDXComponents as o}from"./react-C1Z1VCIV.js";import{M as s,f as i}from"./blocks-TYcCsn9q.js";import"./iframe-BSHJ0V8d.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BlTjoR18.js";import"./index-De7AK4wk.js";const r=`# @autoguru/overdrive

## 10.0.0

### Major Changes

- 375b730: Inputs: a screen reader now hears the hint, the error and that a field is wrong
  
  This changes the accessibility tree, which MFEs can see: inputs gain
  \`aria-describedby\` and \`aria-invalid\`, and the \`DateInput\` group gains a name.
  
  **To migrate**, update your snapshots of these inputs, and remove the id and the
  \`aria-describedby\` wherever you tie \`hintText\` to its field by hand today.
  
  - \`hintText\` is the description of its control in \`TextInput\`, \`TextAreaInput\`,
    \`NumberInput\`, \`SelectInput\`, \`ColourInput\`, \`DateInput\` and \`AutoSuggest\`. An
    \`aria-describedby\` that you pass is kept and is read first, so a hint you tie
    by hand is read twice until you remove the tie.
  - A field that is drawn in its error colours has \`aria-invalid="true"\`. An
    \`aria-invalid\` that you pass wins.
  - \`DateInput\` gives its \`label\` to the group of segments as its name.
  
  No prop changes and nothing looks different. The numbers in the ids that React
  makes can shift in snapshots.

### Patch Changes

- 297ea8d: Inputs: the \`autoComplete\` that you pass reaches the field
  
  \`TextInput\`, \`TextAreaInput\`, \`NumberInput\`, \`SelectInput\` and \`ColourInput\`
  wrote \`autocomplete="off"\` over any value they were given. \`off\` is still the
  default, and what you pass now wins, as it already did in \`AutoSuggest\`.
  
  A field that already passes a value, such as \`email\` or \`organization\`, starts
  to offer autofill with this version.

## 9.1.0

### Minor Changes

- c181110: TableRow: add opt-in expandable rows for roll-up tables. \`expandable\`,
  \`expanded\` and \`onExpandedChange\` make a parent row a controlled disclosure,
  like \`TableHeadCell\`'s \`sort\` and \`onSort\`, and \`childRows\` holds the rows shown
  under it while it is open. An expandable row requires \`expandLabel\`, the
  translated accessible name of its disclosure button. The row gets a leading cell
  with a real button that carries \`aria-expanded\` and \`aria-controls\` and toggles
  on click, Enter and Space. A click elsewhere on the row toggles it too, unless
  it lands on a button, link or form control inside the row. Child rows render
  only while their parent is open, so they are absent from the accessibility tree
  when collapsed. Tables nest one level only.
  
  \`expandedContent\` takes any node instead of, or as well as, child rows: a
  description, a card or a form. It shows in one full-width row under the parent
  while it is open, and a click or typing inside it never toggles the row.
  
  The leading cell is an extra column: give it a track in \`columnTemplate\` and a
  \`TableHeadCell\` with a visually hidden label. \`expandable={false}\` renders the
  leading cell empty, so a row with nothing to expand stays aligned.
  
  An expanded parent takes \`background.emphasisInactive\`; child rows rest on
  \`background.emphasisLight\` and hover to \`background.emphasisInactive\`. Rows that
  do not pass \`expandable\` render exactly as before.

## 9.0.0

### Major Changes

- de3e400: **StandardModal, MinimalModal**: the dialog and its parts are now plain \`div\`
  elements, so an open modal no longer adds page landmarks
  
  This changes the DOM and the accessibility tree, which MFEs can see. No prop
  changes, and the modals look and behave the same. \`Modal\` is not affected.
  
  | Part                           | Before                        | Now                   |
  | ------------------------------ | ----------------------------- | --------------------- |
  | Dialog, both modals            | \`<article role="dialog">\`     | \`<div role="dialog">\` |
  | Title bar, \`StandardModal\`     | \`<header>\`                    | \`<div>\`               |
  | Body, both modals              | \`<main>\`                      | \`<div>\`               |
  | \`footer\` slot, \`StandardModal\` | \`<footer role="contentinfo">\` | \`<div>\`, no role      |
  
  The dialog keeps \`role="dialog"\`, \`aria-modal\` and \`aria-labelledby\`. The
  \`banner\`, \`main\` and \`contentinfo\` landmarks inside the modal are gone, so
  screen reader users no longer meet a second set of page landmarks.
  
  **To migrate**, search your code, tests and end-to-end scripts for anything that
  finds a modal's parts by \`article\`, \`header\`, \`main\`, \`footer\`, \`banner\` or
  \`contentinfo\`:
  
  - Find a \`StandardModal\` by its role and title:
    \`getByRole('dialog', { name: 'Add asset' })\`.
  - Find a \`MinimalModal\` by its role alone: \`getByRole('dialog')\`. It has no
    accessible name, before or after this change.
  - Find the title, body or footer by its content within the dialog, for example
    \`within(dialog).getByRole('button', { name: 'Save' })\` instead of
    \`getByRole('contentinfo')\`.
  - In CSS, replace selectors such as \`article[role='dialog']\` with
    \`[role='dialog']\`, and style your own body and footer content through a class
    you put on it, not through \`main\` or \`footer\`.
  - Update snapshots that include an open modal.
  
  If you use neither these elements nor these landmarks, there is nothing to do.

### Minor Changes

- fac839a: The \`accessibleFocusRing\` opt-in now reaches more rings:
  
  - A nested provider sets its own ring. Leaving the prop off there keeps the
    legacy ring, and its portals follow it.
  - Popovers (the DatePicker and DateField calendar, and PopoverTrigger content)
    and portals with \`noThemedWrapper\` take the accessible ring. It never goes on
    \`document.body\`, so another app on the page that did not opt in keeps its
    ring.
  - A focus ring takes the colour of the ground it is drawn on, not the fill of
    the control. ToggleButtons, DateField and TimeField on dark grounds now reach
    3:1. TextLink keeps its own ring for now.
  - Accordion, StackedBarChart, DonutChart and the DataTable scroll region use the
    shared ring. Accordion cards, and the hover and disabled fills of its headers,
    take the ring for light grounds, so they reach 3:1 inside a dark section.
  - Fills from the deprecated \`backgroundColour\` sprinkle, which
    \`useAttachedBoxes\` uses, switch the ring like \`backgroundColor\` fills do.
  
  \`useTheme()\` now returns \`focusRingClass\`, for containers you portal yourself:
  apply it next to \`themeClass\` and \`overrideStyles\`. Without the prop, nothing
  changes.
- 707271f: Badge: add an opt-in \`uppercase\` prop. It defaults to \`true\`, so existing badges
  look exactly as before. Pass \`uppercase={false}\` to show the label in the case
  it was given, with no added letter-spacing, in bold at the newer sizes: \`small\`
  is 12px type and 20px tall, \`standard\` 14px and 22px, \`large\` 16px and 32px. The
  neutral, blue and red fills also move to stronger semantic colours, and every
  colour meets WCAG AA text contrast in both filled looks.
- a7c9950: Menu: a new \`Menu\` and \`MenuItem\` pair for overflow (kebab) actions, with the
  WAI-ARIA menu button pattern built in. The trigger carries
  \`aria-haspopup="menu"\` and \`aria-expanded\`, the list is a \`role="menu"\` of
  \`role="menuitem"\` buttons, and the keyboard works without extra wiring: the
  first item takes focus on open, the arrow keys move with wrap, Home and End jump
  to the ends, typing a character moves to the next item starting with it, and
  Escape or Tab close the menu and return focus to the trigger. Escape stops at
  the menu, so a menu inside a modal does not close the modal too. Disabled items
  stay reachable, so screen reader users know they exist, but do nothing when
  picked.
  
  Focused items show the design-system focus ring, items take a leading \`icon\`,
  and picking an item closes the menu unless it sets \`closeOnSelect={false}\`. The
  trigger is icon-only by default, with \`label\` as its accessible name.
  
  Use it in place of a \`DropDown\` built as a menu. \`DropDown\` itself does not
  change.

## 8.1.0

### Minor Changes

- 7ab659a: OverdriveProvider: a new opt-in \`accessibleFocusRing\` prop gives the shared
  focus ring a colour that reaches 3:1 (WCAG 1.4.11) on every light and dark
  ground. The ring reads two new tokens, \`color.focus.ringOnLight\` and
  \`color.focus.ringOnDark\`, and switches between them on painted surfaces the same
  way links do. A \`linkColor\` brand override still colours the ring. Where the
  brand cannot reach the contrast, the ring keeps the theme's own compliant
  colour. \`OverdriveLiteProvider\` takes the same prop, and portals carry it.
  
  When the prop is not set, the ring keeps the theme's link colour, so existing
  apps do not change. The base theme's ring is 2.22:1 on white today, so MFEs
  should opt in.
- fcbff21: TableHeadCell: a new opt-in \`sortIconPosition\` prop chooses which side of the
  label the sort icon sits on. Use \`'start'\` to put it before the label and
  \`'end'\` to put it after. A right-aligned column can now pass
  \`sortIconPosition="end"\` to match the other columns in the table and stay
  right-aligned. When the prop is not set, the icon side still follows \`align\`, so
  existing tables do not change.
- 000c03c: Badge: the filled looks (\`standard\` and \`inverted\`) now take their colours from
  the semantic tokens of Design System 2026, so every label reaches at least 4.5:1
  against its fill. Yellow and green had failed: a white label on yellow was 2.2:1
  and on green 2.8:1. Yellow badges now carry a dark red label, and inverted
  badges use the matching \`text\` token on a \`backgroundSubtle\` fill. Every filled
  badge changes colour; the props do not change. The outlined look does not
  change.
- 000c03c: Badge: a new \`ghost\` look shows the label and its icon with no fill and no
  border. The label is set in sentence case and secondary ink in every colour, and
  \`colour\` tints the icon only, so a ghost badge needs an \`icon\`: the type
  requires one, and Badge warns in development without it. A ghost badge is as
  tall as the other looks, and it drops the inline padding so its label lines up
  with the text around it. Badges in the other looks do not change.
- 000c03c: Badge: a new opt-in \`icon\` prop shows an icon beside the label, and
  \`iconPosition\` chooses its side: \`'start'\` (the default) puts it before the
  label and \`'end'\` after it, in the reading direction. The icon is as tall as one
  line of the label, takes the label's colour and is hidden from assistive
  technology. A long label still ends in an ellipsis and the icon is never
  clipped. Badges without an icon do not change.
- 3674404: Heading: now accepts a \`ref\`, as Text does. The ref points to the rendered
  \`h1\`–\`h6\` element, so an app can move focus to a heading without casting the
  component. This works in React 18 and React 19.

### Patch Changes

- 94c646c: Anchor: the label now takes its colour from the element it renders, instead of
  setting the link colour on itself. A plain Anchor looks the same. A Button
  rendered as an Anchor (\`<Button as={<Anchor />}>\`), or an Anchor rendered as a
  Button, now shows the button's own label colour rather than the link colour. In
  a dark theme the link colour on a primary fill could fall well under 4.5:1.

## 8.0.0

### Major Changes

- 1befbe0: StandardModal: opening the modal now moves focus into the dialog, a WCAG 2.4.3
  fix. Focus lands on a focusable element marked \`data-autofocus\` (or one with
  \`autoFocus\`), else the close button. Closing it still returns focus to the
  element that had it before.
  
  This changes focus on open, which MFEs can see: focus lands inside the dialog
  instead of staying on the trigger, the close button shows its focus ring when
  the modal is opened from the keyboard, and screen readers announce the dialog as
  it opens.

### Minor Changes

- 658d0f7: Accordion: a new component for a stack of sections that expand and collapse. It
  has four parts: \`Accordion\`, \`AccordionItem\`, \`AccordionHeader\` and
  \`AccordionPanel\`, and an optional \`AccordionFooter\`. It follows the WAI-ARIA
  accordion pattern. Each header is a heading that holds one button, and the panel
  comes directly after that heading. More than one item can be open at once by
  default. Use \`allowsMultipleExpanded={false}\` to open one item at a time. A
  collapsed panel stays mounted but is \`hidden\`, so find-in-page can open it. It
  has the DS-2026 \`card\` and \`flush\` styles, a \`description\` and a \`trailing\` slot
  in the header, a "Show" / "Hide" cue and an optional "Expand all" button.
  \`actions\` on \`AccordionHeader\` puts buttons or links in the header row, before
  the caret, outside the heading and its button, so they do not toggle the item.
  Under \`prefers-reduced-motion: reduce\` it opens and closes at once.

### Patch Changes

- 108d142: A disabled \`DropDownOption\` is now disabled: it ignores clicks and says so to
  assistive technology with \`aria-disabled\`. Before, it only looked disabled.
- 108d142: DropDown and SplitButton menus keep options grouped in a fragment together, with
  a divider only between groups, now that \`Stack\` flattens fragments again.
- 647f1d6: Modal: the backdrop fades in from clear with the dialog
  (\`animation.duration.long\`) instead of appearing at full strength in one frame.
  The dialog's fade and growth now run on the motion tokens, its growth only under
  \`prefers-reduced-motion: no-preference\`. Closing is unchanged.
- 647f1d6: Motion token sweep and reduced-motion guards. Every transition or animation that
  ran for 100, 150, 200 or 300 ms now reads \`animation.duration.quick\`, \`short\`,
  \`medium\` or \`long\` (same values; no visual change), and two literal
  \`cubic-bezier(0, 0, 0.2, 1)\` curves read \`animation.easing.decelerate\`. Movement
  that still ran under \`prefers-reduced-motion: reduce\` now stops there, while
  colour fades stay: the Button press shrink, the CheckBox tick and Radio dot
  hover shrink, the Switch handle slide, the TextLink icon, StickyBox's pop,
  HorizontalAutoScroller's item scale, the Table sort arrow's flip, the input
  label's float and its notch, and the ProgressBar fill's sweep. Indeterminate
  progress (ProgressSpinner, LinearProgressIndicator) and SliderProgress's
  countdown keep moving, as they carry the information.
- 9b3784b: Floating overlays fade in each time they open (\`animation.duration.short\`,
  \`decelerate\`, opacity only) instead of appearing in one frame: everything placed
  by \`Positioner\` (\`Flyout\`, \`DropDown\`, \`AutoSuggest\`, \`Tooltip\`, \`SplitButton\`
  and the rest) and \`Popover\`, including its full-screen dialog on a phone.
  Nothing moves, there is no closing animation, and nothing fades under
  \`prefers-reduced-motion: reduce\`. A browser test that checks an overlay's
  content is visible straight after opening it should wait for the fade (about 150
  ms).
- 7548d99: Toast: a new toast drops in from just above its place as it fades in
  (\`animation.duration.medium\`, \`decelerate\`), instead of appearing in one frame.
  Toasts already showing don't move, and nothing moves under
  \`prefers-reduced-motion: reduce\`. Removes a \`transition\` on the toast stack that
  named no real property.

## 7.3.1

### Patch Changes

- 613e631: SideNav: a nested item's row now starts just clear of its section's rule, so its
  hover and pressed tint, its current-page bar and its focus ring stay inside the
  section instead of running the full width of the rail over the rule. The label
  does not move, and top-level rows are unchanged.

## 7.3.0

### Minor Changes

- cebccc6: Button: add an opt-in \`appearance\` prop for the DS-2026 design.
  
  \`appearance\` takes \`solid\`, \`outlined\` or \`ghost\`. It applies to \`variant\`
  \`primary\` and \`danger\` (\`solid\`, \`outlined\`) and \`secondary\` (\`outlined\`,
  \`ghost\`), and reads the \`color.button.*\` tokens, with separate hover and pressed
  colours. Under \`appearance\` the button uses the 2026 type (\`p1\` on medium, \`p2\`
  below), \`semiBold\`, \`radius.small\` (\`radius.xsmall\` on xsmall; \`rounded\` still
  makes a pill) and \`elevation.z1\` on solid. Heights are 48px, 36px and 28px, so
  medium still lines up with inputs. The loading spinner takes the label colour,
  and disabled keeps the 30% fade.
  
  Without \`appearance\` nothing changes: the seven variants, the 48px medium
  height, weight 500 and \`size[4]\` stay as they are. \`ButtonAppearance\` is
  exported. \`outlined\` and \`minimal\` are marked deprecated in favour of
  \`appearance\`, and still work.
  
  \`colorOverrides\`: the solid primary hover and pressed colours now stop deepening
  where the label would drop below 4.5:1 on them, so a bright brand under dark
  text keeps a readable press state.
- 102922f: Adds \`animation.duration\` tokens to the theme contract: \`quick\` (100ms), \`short\`
  (150ms), \`medium\` (200ms) and \`long\` (300ms), the same in every theme. They are
  the durations components already used, so nothing moves differently. CopyButton,
  StepProgress and StageStatusList now read them, and CopyButton and StepProgress
  share one \`arrive\` keyframe.

### Patch Changes

- dc07d22: Button: the primary \`appearance="outlined"\` label now reads at 4.5:1 on the page
  and on its hover and pressed fills.
  
  It takes a new token, \`color.button.primary.outlined.label\` (green900 in base).
  Base's green800 fell to 4.36:1 on hover and 4.09:1 on pressed. Under
  \`colorOverrides\` the label is the brand where it already reads on all three, and
  otherwise the brand shaded until it does, so a bright brand no longer draws an
  illegible label. \`color.button.primary.outlined.text\` and the legacy \`outlined\`
  button are unchanged.
- 53b3a00: Avatar: an image that loads after the avatar is drawn now fades in over the
  fallback (\`animation.duration.medium\`, opacity only) instead of appearing in one
  frame, so a list of avatars loading at different times no longer flickers. An
  image the browser already holds is there from the first paint. The image is
  clear until it has loaded, so a large image no longer paints in part over the
  initials. Under \`prefers-reduced-motion: reduce\` it appears at once.
- 57554a7: FileRow: a file that completes while its bar shows keeps the bar until it has
  filled to the end, then the outcome fades in where the bar was and its tick
  grows in, 350 ms in all. A failure fades in without filling the bar. The row
  keeps its height, and the outcome is announced once the bar has finished. A row
  first drawn with an outcome, and every row under
  \`prefers-reduced-motion: reduce\`, shows the outcome at once, as before.
- 53b3a00: Paint-only colour fades where a state changes on screen: the StepProgress step
  that becomes current takes its fill, ring and ink over
  \`animation.duration.medium\`; the FileDropZone badge takes its drag colours as it
  lifts (\`short\`); an ActivityBadge whose status changes fades its dot and halo to
  the new colour (\`short\`). Nothing moves, and the first paint is unchanged.
- 57554a7: Positioner: an open popover, tooltip or menu now places itself again when its
  trigger or itself changes size, for example once a web font has loaded and
  redrawn a label. Before, it was placed only when it opened, on a scroll or a
  window resize, or when it rendered, so a size change in between left it off its
  trigger. It watches both with a \`ResizeObserver\` while open and stops when it
  closes.
- 53b3a00: SideNav: when \`type\` changes after the first paint, the labels fade in
  (\`animation.duration.short\`, opacity only) instead of appearing in one frame.
  The labels of the first paint are simply there, and nothing fades under
  \`prefers-reduced-motion: reduce\`. The rail's width is still the shell's: a new
  _Animated shell_ story shows a shell animating its column with
  \`grid-template-columns\`.
- 57554a7: SideNav: a section now slides open and shut instead of snapping. The rows below
  it move with the caret, over \`animation.duration.medium\` with the standard
  easing, and nothing above it moves. A closed section is \`inert\` at once and
  \`visibility: hidden\` once shut, so its rows leave the Tab order and the
  accessibility tree as before. Under \`prefers-reduced-motion: reduce\` it opens
  and closes instantly. The section's list now sits in a wrapping \`div\` and no
  longer carries the \`hidden\` attribute.
- cfbd0ac: \`colorOverrides\` now brands the DS-2026 solid primary button tokens too.
  \`primaryBackground\` sets \`color.button.primary.solid.default\`, its hover,
  pressed and border are shaded from it by the same steps as base's own ramp, and
  the label takes the same colour as the current primary button. Nothing reads
  these tokens yet, so nothing renders differently.

## 7.2.0

### Minor Changes

- d0b9e6d: Add \`ActionCard\`, a card that is one link or one button: a heading with optional
  supporting copy, media before it and a chevron after it.
  
  - Pass \`href\` to render a link (optionally through a router's link component
    with \`as\`), or \`onClick\` to render a button. The card holds no other
    interactive content.
  - The card's accessible name is everything it shows: the heading, then the
    description, then any custom \`trailing\` content. So the name holds the visible
    label (WCAG 2.5.3, Label in Name). \`media\` and the default chevron are
    decorative.
  - Every state occupies the same box: hover, pressed, focus and disabled change
    colour, outline and cursor, never size or position. The media slot is a fixed
    square on a tinted tile, which holds its place while an image loads. The
    default chevron sits level with it, and a disabled card mutes its image.
  - On hover and focus the chevron moves a step the way it points, and colours
    ease between states, unless the user asks for less motion.
  - Custom \`trailing\` content sits beside the copy while the copy keeps half the
    room, and moves beneath it, on the copy's leading edge, when there is not room
    for both, so it is shown in full at any width.
  - It takes its look from the existing theme: an \`OptionGrid\` item's padding and
    minimum height, an interactive \`FilterChip\`'s hover colours and the shared
    focus outline.
  - Layout uses logical properties, and the default chevron mirrors in
    right-to-left layouts.
  - Import it from \`@autoguru/overdrive/components/ActionCard\`. It joins the
    package barrels, and with them the precompiled entry, in a separate change.
  - All copy arrives through props, so the component carries no text of its own.
- abe9dee: Add \`DescriptionList\` and \`DescriptionListItem\`: a native description list (\`dl\`
  with a \`div\` around each \`dt\` and \`dd\` pair) for the details of one thing, such
  as a vehicle, a booking or an account.
  
  - \`layout\` is \`stacked\` (value beneath its term) or \`inline\` (value beside its
    term, on the same baseline). The \`inline\` term column has a fixed width built
    from the theme's space steps, wide enough for an everyday term of two or three
    words. A longer or translated term wraps inside its own cell, hyphenated where
    the browser knows the language, and the values do not move sideways. An item
    too narrow for the term and a value wide enough for a date or an identifier,
    as on a narrow phone, shows the value beneath its term.
  - \`columns\` is \`1\`, \`2\` or \`3\`, the most columns of items. The list drops to
    fewer when its container is too narrow, with no media or container query.
  - \`size\` is \`standard\` or \`small\`, using the theme's text sizes through the same
    \`typography()\` utility as \`Text\`. \`small\` also narrows the term column.
  - Every value reserves one line at the list's size, so a one-line value that
    loads late does not change the height of the list.
  - Import it from \`@autoguru/overdrive/components/DescriptionList\`. It joins the
    package barrels, and with them the precompiled entry, in a separate change.
  
  The component holds no text: terms and values arrive through
  \`DescriptionListItem\`, already translated and formatted.
- abc1071: Alert: allow \`action\` together with \`dismissible\` or \`onRequestClose\` under
  \`appearance="detail"\`. The action keeps its slot beside the body copy and the
  close control follows it at the end of the row. Dismiss-only call sites are
  unchanged.
  
  Two things move in a detail alert that has an action, with or without a close
  control. Beside copy taller than a title and two lines, the action now sits near
  the top of the alert, level with the start of the copy, where it used to sit at
  the middle of the paragraph. With no title, the icon and the close control now
  sit on the same line as the copy and the action, where they used to sit a few
  pixels above it.
- f20ef7e: Badge: add \`look="outlined"\`, a bordered badge on the default surface for labels
  such as a registration plate. \`colour\` sets the border and the label stays in
  body ink. It is as tall as the \`standard\` and \`inverted\` looks, which are
  unchanged, and wider by its border.
- 0e12c41: Button: add an opt-in \`aria-pressed\` prop so a Button can act as a toggle
  button. It is forwarded to the rendered element; when it is unset no attribute
  is rendered and the output is unchanged.
- 47db60b: Add \`CopyButton\` and \`CopyField\` components.
  
  \`CopyButton\` writes a string to the clipboard and confirms it. It comes as an
  icon-only button or a text button, with or without a border (\`minimal\`). It
  holds the same box in both states, confirms with a green tick in a circle,
  announces the confirmation through a polite live region that is always mounted,
  and reverts after two seconds. The icon-only button shows its label in a tooltip
  on hover and keyboard focus, and the confirmation in the same place. A text
  label cut short by its container shows in full in a tooltip too. The tooltip is
  drawn in a portal, so the button needs an \`OverdriveProvider\` above it.
  
  \`CopyField\` is a \`Field\` label over a tinted, read-only \`TextInput\`, with a
  bordered \`CopyButton\` of the same height beside it. It takes an optional
  \`description\`, and has opt-in monospace and masked values. A long value ends in
  an ellipsis. A masked field shows a fixed row of dots, so neither the value nor
  its length is on show.
  
  Neither component ships any text: every label is a required prop. A failed copy
  is reported through \`onCopy(false)\` for the caller to surface.
  
  Until they are added to the package barrels, import them from
  \`@autoguru/overdrive/components/CopyButton\` and
  \`@autoguru/overdrive/components/CopyField\`. The precompiled entry,
  \`@autoguru/overdrive/compiled\`, is built from the barrels and does not include
  them yet.
- cc84270: Add an optional \`label\` prop to \`DividerLine\`.
  
  \`label\` places text in the middle of the divider with a rule on either side, for
  separators such as "or sign in with a password". It takes any \`ReactNode\`, so
  the copy arrives translated from the caller; the component holds no text of its
  own. The label is set as a \`Badge\` sets its label: small, medium weight,
  uppercase and lightly tracked, in the secondary text colour. The rules follow
  the existing \`size\` prop and share the free space equally. With no \`colour\` they
  take the theme's border colour, so they match the borders of the fields and
  cards around them; pass \`colour\` to change it. Long copy wraps between the rules
  in at most 70% of the divider, so the rules keep some length, and a word too
  long for a line breaks at a syllable where the browser can hyphenate the
  language. It works with \`isVertical\` too, as rule, label, rule in a column; keep
  that label short.
  
  With a label, \`className\` and \`space\` apply to the element that holds the label
  and both rules. A labelled divider is as tall as its label's line, so set the
  label from the first render.
  
  The label is plain text to assistive technology and the two rules are
  \`aria-hidden\`. \`DividerLine\` still sets no role, with or without a label.
  
  A divider with no \`label\` renders exactly the markup it did before.
  
  \`DividerLine\` also accepts \`testId\` now, like the rest of the library, and sets
  a \`displayName\`.
- 3d6d833: Add ActivityBadge component (DS-2026): active/pending/inactive status indicator.
  
  A small coloured dot with the status in words beside it. The dot is never the
  only signal: the type requires a visible \`label\`, which is the badge's only
  name, and the dot beside it is decorative and hidden from assistive technology.
  With copy that draws nothing, such as an empty string, the badge draws nothing
  at all, so a dot never shows without its words. \`detail\` adds secondary text
  after the label, one size smaller, such as a relative time formatted by the
  caller. The dot is a saturated core in a soft halo of the same hue, and it holds
  a fixed box, so a status change moves nothing.
  
  Import it from \`@autoguru/overdrive/components/ActivityBadge\`.
- 7484241: Add Avatar component (DS-2026): initials/icon/profilePic types,
  small/medium/large sizes, circle/square shapes, optional padding. \`initials\`
  takes one or two characters; given more, the avatar shows its icon instead of
  drawing part of them.
- 987e464: LoadingBox: add three opt-in props for text placeholders.
  
  - \`textLine\` makes the placeholder one line of the surrounding text tall, so it
    sits in a \`Text\` or \`Heading\` the way the loaded text will.
  - \`lines\` stacks several placeholder lines, spaced by the \`2\` space token.
  - \`statusLabel\` makes the box a \`status\` region with the label as visually
    hidden text.
  
  With these props unset, LoadingBox renders exactly as before.
- 57bc111: Add \`EmptyState\`, the block that stands in for content that is not there: a list
  with no items yet, a search with no results, a panel waiting on its first
  upload.
  
  - \`heading\` is required and renders a real heading; \`headingLevel\` (\`h2\`, \`h3\`
    or \`h4\`, default \`h2\`) sets the element without changing the look.
  - \`icon\` leads the empty state with an Overdrive icon on a soft disc. \`media\`
    takes its place when you have an illustration, in a fixed square per \`size\`,
    so an image that loads late moves nothing. Both are hidden from assistive
    technology, unless the element passed to \`media\` carries \`aria-label\`,
    \`aria-labelledby\` or a non-empty \`alt\`.
  - \`description\` and \`actions\` are optional. The copy keeps to a short, centred
    measure. Actions sit side by side while they fit and stack at one shared width
    when they do not. Every word arrives through props, so the component holds no
    copy to translate.
  - \`size\` is \`standard\` (default) or \`compact\`.
  - The root fills and centres itself in a flex or grid container that stretches
    its items, and takes a \`min-block-size\` through \`className\`, so the space of
    the content it replaces can be reserved.
  
  Additive: a net-new component that uses semantic tokens only. Until it is added
  to the barrels it is reachable at \`@autoguru/overdrive/components/EmptyState\`
  only, and is not part of \`@autoguru/overdrive/compiled\`. Nothing existing
  changes.
- 9ab9c04: Add \`Field\`, which puts a label, and optionally a description, above a form
  control. Overdrive's inputs draw their label inside the border, and with
  \`notch={false}\` they draw none; \`Field\` supplies it for \`TextInput\`,
  \`SelectInput\`, \`TextAreaInput\` and \`NumberInput\`.
  
  \`Field\` renders a native \`<label>\` tied to the control by \`htmlFor\`, an optional
  \`requiredIndicator\` after the label, and an optional \`description\` with the id
  \`\${htmlFor}-description\` for the control's \`aria-describedby\`. It holds no text
  of its own. It reserves at least one line for the label and, when a description
  is given (an empty string counts), for the description, so copy that arrives
  late does not move the control. Hint and error text stay on the input
  (\`hintText\`, \`reserveHintSpace\`).
  
  Import it from \`@autoguru/overdrive/components/Field\`.
- d237bb3: Add FileDropZone component: a drop target for files with a browse button that
  opens the system file picker. Filters by \`accept\`, reports files through
  \`onFiles\`, and takes all of its copy through props.
- 41cf924: Add FileRow component: one file in an upload list, with its type icon, name,
  size, status and actions. The name leads on one line beside the actions. A name
  too long for the row is cut in the middle, so its extension stays in view, and
  the whole name is still read out and offered as the \`title\`. A row less than 360
  px wide inside its padding is compact: a smaller tile, tighter gaps and a
  shorter end to a cut name keep enough of the name in view to recognise it. The
  size and the status share one quieter line under the name, which runs the width
  of the row. The icon spans the two lines and the action buttons are centred on
  the name. A file being worked on draws the progress bar when \`progress\` is
  known, with \`statusText\` after it for the figure, and a turning ring when it is
  not. A finished file gets a tick, and a failed one a warning and a tinted icon.
  With a few words of status the row keeps the same height across its five
  statuses (\`queued\`, \`uploading\`, \`processing\`, \`complete\`, \`error\`), so a list
  of files does not move as they progress. A long status is never cut: it wraps
  and the row grows. The action slot is as wide as its buttons and never narrower
  than one; while it is empty the name runs on into it. The progress bar is
  exposed as a \`progressbar\`, and the outcome (complete or failed) is announced
  from a polite live region. All copy comes from props. Import it from
  \`@autoguru/overdrive/components/FileRow\`.
- 6009efb: Add StageStatusList and StageStatusItem components: a vertical list of named
  stages, each \`complete\`, \`inProgress\`, \`waiting\` or \`error\`, for a job the user
  is waiting on. A rail joins each stage to the next and fills below a finished
  one, so the list reads as a sequence. Each status has its own marker: a green
  ring with a tick, \`ProgressSpinner\` on a dark disc, a hollow grey ring and a red
  disc with a cross. Every stage has a fixed marker column and a reserved line for
  its detail, so the list does not move as the stages progress. It is an ordered
  list and a polite live region: each status is text for assistive technology
  through \`statusLabel\`, and each stage is atomic so that it is read out whole
  when it changes. All copy comes from props. Import them from
  \`@autoguru/overdrive/components/StageStatusList\`.
  
  The \`@autoguru/icons\` peer dependency floor rises from \`>=2.0.0\` to \`>=2.1.0\`,
  because \`StarRating\` already uses \`StarFilledIcon\`, which 2.0.x does not export.
- 1be43db: Add Breadcrumbs component (DS-2026): Breadcrumbs + BreadcrumbItem with
  large/small sizes. The current page carries the emphasis and link crumbs use
  TextLink's quieter linked-text appearance. A trail that does not fit wraps, so
  every label shows in full; only a crumb longer than a whole row truncates, and
  it gives its full label in a tooltip on hover and keyboard focus.
- 056d4e6: Export the new components from the package root: \`ActionCard\`, \`ActivityBadge\`,
  \`Avatar\`, \`Breadcrumbs\` and \`BreadcrumbItem\`, \`CopyButton\`, \`CopyField\`,
  \`DescriptionList\` and \`DescriptionListItem\`, \`EmptyState\`, \`Field\`,
  \`FileDropZone\`, \`FileRow\`, \`SideNav\`, \`SideNavItem\` and \`SideNavSection\`,
  \`StageStatusList\` and \`StageStatusItem\`, and \`StatTile\`, with their types. Also
  export the \`StepProgressCompletedIndicator\` and \`TypographyFontProps\` types.
  Because \`@autoguru/overdrive/compiled\` is built from these exports, it now
  includes these components and their styles too. The deep imports keep working.
- 161c0e4: Add a \`lang\` prop to StandardModal, TabList, SimplePagination and Pagination so
  the English labels they own can be translated: the modal's close button, the tab
  list's scroll buttons, and the pagination root and arrow button labels. Every
  default is unchanged.
  
  AutoSuggest's \`lang\` now also takes an object of labels, \`clear\` and \`close\`,
  for its clear and full-screen close buttons. A string is still forwarded to the
  input as the native \`lang\` attribute. The prop's type widens from \`string\` to
  \`string\` or that object, so a wrapper that reads \`lang\` from AutoSuggest's props
  and hands it to something that wants a string needs to narrow it first.
- e22d6fc: Add \`OverdriveLiteProvider\`, a lighter provider for apps whose colours are fixed
  at build time. It supplies the same contexts and markup as \`OverdriveProvider\`
  but leaves out the theme's token values and the runtime colour library, saving
  about 8 kB of gzipped JavaScript in a minimal app. Brand colours can be resolved
  ahead of time with the new \`makeColorOverrideStyles\` (also on
  \`@autoguru/overdrive/themes/colorOverrides\`) and passed as
  \`colorOverrideStyles\`. \`OverdriveProvider\` is unchanged.
- 8d54b99: **OptionGrid**: an option item can now carry a \`tag\` and \`media\`. Both are
  optional and must not be interactive.
  
  - \`tag\` (\`ReactNode\`) is shown on its own line above the label, in a slot of
    fixed height. While any option has a tag every option keeps room for one, so
    options are the same height with and without a tag, and no option moves or
    changes size when a tag comes, goes or changes. An option without a tag
    centres its copy in that room. The room arrives with the first tag and goes
    with the last, so the options grow or shrink once when that happens: where
    tags load or clear after the first render, keep at least one tag on screen.
    Keep tags short: a tag wider than its option is cut short. A string is shown
    as a neutral \`Badge\`, and so is a number, formatted for the current locale.
    The tag is read out as part of the option's name, before the label.
  - \`media\` (\`ReactElement\`) is shown before the label in a fixed square box, so
    nothing moves when an image loads. It is decorative: hidden from assistive
    technology and inert. A photo or video fades when its option is disabled.
  
  A grid that uses neither keeps its look, behaviour, markup and classes.
- 9abff1d: ProgressBar: add opt-in \`aria-label\` and \`aria-labelledby\` props. Passing either
  exposes the bar as \`role="progressbar"\` with \`aria-valuenow\` (the value as a
  whole percent), \`aria-valuemin\` and \`aria-valuemax\` (0 to 100). Without a label
  the bar stays decorative, as before. A labelled bar whose value is \`NaN\` reports
  no \`aria-valuenow\` and shows an empty track.
  
  ProgressBar and ProgressBarGroup: add \`testId\`.
  
  Nothing changes unless a new prop is set: the markup, the class names and the
  look of existing bars are the same.
- c7ab432: **SearchBar**: add an \`endSlot\` prop for controls at the end of the bar, such as
  a dictation button and a send button. In a bar at least 480px wide the slot
  keeps room for two controls, so the input is the same width whether the slot
  holds two, one or none. A narrower bar gives the slot only the room its controls
  take, sets its controls closer together and its text and search icon smaller, so
  a short placeholder beside two small buttons can be read in full. A disabled bar
  looks the same with a slot as without one. A press in a slot that holds controls
  stays with them and does not focus the input; a slot with nothing in it yet is
  still part of the bar. Beside a slot, a placeholder or a value longer than the
  input ends in an ellipsis until the input has focus. Without the prop the bar
  looks, behaves and renders as before.
- f75ec67: Add SideNav (DS-2026): \`SideNav\`, \`SideNavSection\` and \`SideNavItem\`, the
  vertical navigation rail of an application shell, in a \`textIcon\` and an
  \`iconOnly\` layout.
  
  Rows are rounded and sit inside the rail's padding, and the rail draws its own
  trailing border. The current page is tinted, carries a bar on its leading edge
  and has a heavier label, the same at every level. A closed section that holds
  the current page carries that mark on its header. A section's items run beside a
  rule dropped from its icon, start where its label starts and are set a step
  smaller. A section header is a disclosure button whose caret turns. A section
  that cannot be closed has a small group label for a header.
  
  The expanded rail fills the column its shell gives it and is never narrower than
  four icon-only rails. From the tablet breakpoint up a label too long for it is
  cut with an ellipsis and shown in full in a tooltip; below that breakpoint it
  wraps. The icon-only rail draws no label: the label is the accessible name and a
  tooltip, and an item without an icon shows the first two characters of its
  label. Every row keeps its place when the layout changes.
- 708eb3b: Add \`StatTile\`, a tile for one figure with its name: a count, a total, an
  average.
  
  - \`label\` and \`value\` are required. \`value\` arrives already formatted for the
    user's locale and asks the font for tabular figures. The default theme's font,
    Averta, has none, so its digits stay proportional for now. Every word arrives
    through props, so the component holds no copy to translate.
  - \`unit\` sits after the value, a space apart, in smaller type.
  - \`delta\` shows how the figure changed: \`trend\` (\`up\`, \`down\` or \`flat\`) points
    the arrow and \`tone\` (\`positive\`, \`negative\` or \`neutral\`, the default) picks
    the colour. They are separate because a falling cost is good news. The arrow
    is hidden from assistive technology, so \`delta.text\` carries the meaning.
    Leave \`trend\` out and no arrow is drawn, for a delta that is still loading.
  - \`caption\` is a line of supporting copy, the quietest line of the tile.
  - The figure leads: it is the largest, heaviest line, with its name set quietly
    above it. Only the lines that are passed take up room.
  - Tiles placed straight into a CSS grid, with nothing else in it, share their
    lines across each row of the grid, so the figures line up even where one label
    wraps. Anywhere else a tile keeps to itself.
  - There is no loading prop: pass a placeholder as \`value\`, such as a
    \`LoadingBox\` in an inline-block wrapper, and as \`delta.text\`, and the tile
    stays still when the figures arrive.
  - \`as\` is \`div\` (default), a group named by its label, or \`li\` for a tile in a
    list of figures.
  
  Additive: a net-new component that uses semantic tokens only. Until it is added
  to the barrels it is reachable at \`@autoguru/overdrive/components/StatTile\`
  only, and is not part of \`@autoguru/overdrive/compiled\`. Nothing existing
  changes.
- 9409dcb: **StepProgress**: add an opt-in completed tick and vertical group labels.
  
  - \`completedIndicator="tick"\` swaps the number of every step behind \`activeStep\`
    for a green tick on a tinted circle ringed in green, the way \`StageStatusList\`
    draws a finished stage. With \`onDark\` it is a white tick on a solid green
    circle. The default, \`number\`, keeps today's look, where a completed step is
    drawn like an upcoming one. The circle keeps its size, so moving through the
    flow shifts nothing. A tick that replaces a number fades in as it grows to
    size, except under \`prefers-reduced-motion: reduce\`.
  - \`completedLabel\` is the completed state in words for assistive technology. It
    is not drawn. Pass translated text with the tick; the component has no English
    default.
  - \`groupLabels\` puts a label above the first step of each group in the
    \`vertical\` layout, keyed by 1-based step number:
    \`groupLabels={{ 1: 'Account', 4: 'Fleet' }}\`. The connector into a step that
    starts a group is left out.
  - \`groupLabelLevel\` (\`'h2'\` to \`'h6'\`) makes each group label a real heading at
    that level, so assistive technology can list and jump between groups. Unset,
    each label is text.
  - \`StepProgressItem\` gains the matching \`completed\` and \`completedLabel\` props.
  - \`activeStep\` one past the last step leaves no step current, with every step
    behind it.
  
  One visual fix that changes an existing default: in the \`vertical\` layout, a
  step label that wraps onto a second line now starts each line at the leading
  edge. It used to centre each line beside the circle, which read as broken.
  One-line labels are as wide as their text, so they do not move, and labels under
  the circle in the \`horizontal\` layout stay centred. No existing story changes.
  
  Nothing else changes unless a new prop is set: the markup and the class names of
  existing sequences are the same.
- fce3db7: Add an opt-in \`intent\` prop to \`TableRow\`
  (\`'danger' | 'information' | 'success' | 'warning'\`). It paints an
  \`IntentStripe\` along the left edge of the row's first cell (which must be a
  \`TableCell\`) and mirrors the value to \`data-intent\` on the row. The stripe is
  decorative and takes no space, so put the status it stands for in a cell as text
  too.
  
  Without \`intent\` the row renders exactly as before.
- 591ac7a: Add opt-in \`family\` and \`tabularNums\` props to \`Text\`, and to the \`typography\`
  and \`textStyles\` style functions.
  
  - \`family\` takes \`sans\` or \`mono\` and sets the theme's \`typography.fontFamily\`
    or \`typography.fontFamilyMono\` stack. Unset, the font is inherited as before.
    Mixing the two families inline on one line can make that line taller by the
    difference in the fonts' metrics.
  - \`tabularNums\` sets \`font-variant-numeric: tabular-nums\`, so digits share one
    width: figures align in columns and a changing number does not shift what sits
    beside it. It needs a font that has tabular figures (OpenType \`tnum\`).
    AvertaStandard, the font of the themes shipped today, has none, so there the
    figures are unchanged until the font carries them. Set figures in the default
    family with \`tabularNums\`. Keep \`family="mono"\` for identifiers, and for
    figures that are compared digit by digit.
  
  \`\`\`tsx
  <Text family="mono">1FTFW1ET5DFC10312</Text>;
  
  // figures: the default family, with tabular figures where the font has them
  <Text tabularNums>{formattedTotal}</Text>;
  \`\`\`
  
  Both are additive. With neither prop set, the class list and the rendered markup
  are unchanged. The props are typed by the new \`TypographyFontProps\` interface,
  importable from \`@autoguru/overdrive/styles/typography\`. \`TypographyProps\` and
  \`TextStylesProps\` are unchanged, so \`Heading\` and \`TextLink\` do not accept the
  new props.

### Patch Changes

- 75961ad: Field: the label and description now sit a little further from the control, so
  they read as one block that belongs to it. A required or optional indicator
  moves to a new line together with the last word of the label and is never left
  on a line of its own; the control's accessible name does not change. Where the
  browser can hyphenate the page's language, a word of 20 letters or more that is
  too long for the field breaks between syllables with a hyphen. The description
  avoids a one-word last line where the browser supports \`text-wrap: pretty\`.
- 92acd61: LoadingBox: design pass over the text placeholder props.
  
  - A stack of \`lines\` now ends short. The last line is two thirds as wide, the
    way a paragraph ends.
  - \`borderRadius\` on a LoadingBox with \`lines\` rounds each line. It used to go to
    the wrapper, where it showed nothing. A \`textLine\` bar keeps its rounded ends
    too.
  - A \`textLine\` bar stays near the height of the letters at every text size. It
    used to thin to a 4px rule in the smallest text and grow into a block in the
    largest. Body text sizes are unchanged.
  - The blink stops for people who ask their system for less motion
    (\`prefers-reduced-motion: reduce\`). The placeholder holds still at full
    strength. Nothing changes for anyone else.
- a7ffe5a: Switch the package manager from Yarn to Bun. Tooling only: the published package
  contents are unchanged apart from the version. Contributors need Bun 1.4.5 or
  later.

## 7.1.0

### Minor Changes

- 76e9c20: Add \`@autoguru/overdrive/compiled\`, a precompiled entry for bundlers and test
  runners with no vanilla-extract plugin, such as Bun, \`bun test\`, Rolldown,
  rspack and esbuild. Its JavaScript holds only class names; the styles are plain
  CSS compiled at Overdrive's build time, imported once from
  \`@autoguru/overdrive/compiled/styles.css\` (plus the optional
  \`@autoguru/overdrive/compiled/reset.css\` and \`fonts.css\`). Rolldown 1.x no
  longer bundles CSS, so with plain Rolldown load \`styles.css\` outside the bundle
  (a \`<link>\` or a copy step). Themes are on
  \`@autoguru/overdrive/compiled/themes\`, and the public \`components\`, \`styles\` and
  \`utils\` deep-import indexes are on \`@autoguru/overdrive/compiled/components\`,
  \`/styles\` and \`/utils\`. Other deep imports have no compiled version.
  
  The entry is additive: \`@autoguru/overdrive\` and every existing deep import
  build and behave as before.

## 7.0.0

### Major Changes

- e4eb8c1: Add an opt-in \`appearance\` prop to \`Alert\`, wiring the DS-2026 Toast & alert
  design, pass it through \`useToast()\`, and bring the established \`Alert\` render
  up to the same alignment and spacing.
  
  \`appearance\` takes \`detail\` or \`message\`, the two layouts the 2026 frame
  specifies. \`detail\` is the bordered card — \`z3\`, \`border.default\`,
  \`radius.xsmall\`, a 6px left tab in the intent foreground, 16/20px padding, an
  optional \`title\` and an optional \`action\` slot. \`message\` is the tinted
  single-line layout — intent \`backgroundSubtle\`, no border, no shadow, no close,
  12px padding, p2 body. Both draw body copy in \`foreground.primary\` on every
  intent.
  
  ## Breaking
  
  **\`AlertProps\` is no longer an interface.** It is now
  \`AlertBaseProps & (AlertActionProps | AlertDismissProps)\`, so that an alert
  carries either an action or a dismiss control and never both. An interface
  cannot extend a union, so \`interface MyProps extends AlertProps {}\` stops
  compiling; take \`AlertBaseProps\` or the arm you want instead — all three are
  exported. Note the exclusion only holds for object literals and inferred
  spreads: \`Omit<AlertProps, …>\` collapses the union and lets both through again.
  
  **Every existing \`Alert\` renders differently, with no opt-in.** The established
  path now matches the 2026 spacing:
  
  - container padding goes from 8px to 16px, so an alert is roughly 8px taller and
    sits 8px wider inside
  - the status icon aligns to the first line of body copy instead of sitting below
    it, and body copy top-aligns instead of centring
  - the close control is a bare 24px button rather than the 36px
    \`Button minimal rounded secondary small\`, with a hover colour change in place
    of the minimal-secondary hover fill
  - \`success\` and \`warning\` use filled status glyphs instead of outline ones, so
    the status icon set is filled on every intent, as the 2026 frame specifies
  
  \`Toast\` renders \`Alert\` with no \`appearance\`, so every toast inherits all of the
  above whether or not a call site opts in. That is the widest surface here.
  
  ## Toaster
  
  \`useToast()\` takes an optional third argument, so a toast can opt in per call:
  \`toast.success(message, duration, { appearance: 'message' })\`. The two existing
  arguments are unchanged, so every current call site compiles. \`ToastOptions\` is
  exported for consumers typing their own wrappers.
  
  Note \`appearance="message"\` renders no close control at all, so a toast opted
  into it can only disappear on its duration timer — \`dismissible\` and
  \`onRequestClose\` are ignored there.
  
  ## Filled status icons
  
  The 2026 frame binds \`AG-CheckCircleFilled\` and \`AG-WarningTriangleFilled\`;
  \`@autoguru/icons@2.2.0\` is the latest published and ships no filled status
  icons. \`success\` and \`warning\` are vendored locally in
  \`lib/components/Alert/intentIcons.tsx\` from Phosphor Icons (MIT, fill weight) —
  the same family the package's own regular-weight icons come from, so they match
  the optical size of the icons they replace. Delete that file and point
  \`iconMapForIntent\` back at the package once it ships them. \`danger\` and
  \`information\` already use the package's filled \`AlertCircleIcon\` and
  \`InformationIcon\` and are untouched.
  
  ## Localisation
  
  \`closeLabel\` sets the close control's accessible name on both the established
  and the \`detail\` layouts. It defaults to \`close\`, so nothing changes for a call
  site that does not pass it; pass a translated string to localise the control
  alongside \`title\` and the body copy.
  
  ## Accessibility
  
  The close control's hit target was 36x36 under the old \`Button\` and is now a
  24x24 minimum, which meets WCAG 2.5.8 but is smaller than it was. Its glyph
  stays on \`foreground.tertiary\`, which is 2.81:1 on \`background.default\` and
  below the 3:1 that 1.4.11 asks for — unchanged from the previous control, and
  left for the token to fix rather than hardcoding a colour here.
  
  \`detail\` keeps \`role="alert"\` and \`message\` is given \`role="status"\`, since the
  frame uses it for passive copy. An alert carrying an \`action\` cannot also carry
  a close control, so it stays on screen until the action is taken.
  
  ## Not done
  
  - **\`color.info.backgroundSubtle\` does not match the frame.** The token is
    \`#e1edfe\` and carries a comment asserting it is deliberately not blue-200; the
    small Info message in the frame is \`#bad4ff\` (Blue/200). The token wins —
    hardcoding the frame's swatch would put a raw hex in the component and leave
    the token wrong for everyone else.
  - **The 24px detail icon has no token.** \`icon.size\` runs 16 / 20 / 32, so both
    layouts use \`medium\` (20px) rather than the frame's 24px.
  - \`IntentStripe\` is untouched and still exported. The 2026 tab is a flow child
    rather than \`IntentStripe\`, because that one is \`position="absolute"\` +
    \`height="full"\` and will not stretch alongside a heading and an action row.
  
  \`AlertProps\` now extends \`TestIdProp\`, so \`Alert\` accepts \`testId\` like the rest
  of the library.

## 6.3.0

### Minor Changes

- 391f5c8: \`Tabs\`: \`segmented\` can no longer clip a label, and gains a hug mode.
  
  \`appearance="segmented"\` set \`flex: 1 0 0\` on every tab alongside \`min-width: 0\`
  and \`overflow: hidden\`, so a segment was free to shrink below its own label and
  silently clip it — a bar of five uneven labels left the longest with 6px of its
  16px padding while the shortest carried 50px, and any narrowing cut the longest
  label's first character.
  
  The floor is now \`min-width: min-content\`, so a segment cannot shrink past its
  own label. Segments still take equal width and the bar still fills its
  container, exactly as before; a container too narrow for the labels now scrolls
  horizontally instead of hiding or clipping them, so every tab stays reachable at
  any width.
  
  \`TabList\`'s existing \`stretch\` prop now applies to \`segmented\` as well, and
  defaults to \`true\` there. Pass \`stretch={false}\` to size each segment to its own
  label (\`flex: 0 1 auto\`) and have the bar hug its tabs (\`width: fit-content\`);
  every segment then carries the same horizontal padding whatever its label.
  \`max-content\` was not enough for that mode: it cannot shrink, so the bar
  overflowed and clipped the last tab instead.
  
  Bar height is unchanged at 40px in both modes, \`stretch\` and \`scrollable\` behave
  exactly as before on every other appearance, and \`scrollable\` with \`segmented\`
  still throws the invariant it always did. No prop was added, removed or renamed,
  and no existing \`segmented\` bar changes how it renders unless it opts into
  \`stretch={false}\`.
  
  \`Tab\`, \`TabList\`, \`TabPane\` and \`TabPanes\` also pick up the house component
  conventions: each accepts an optional \`testId\`, each root carries a
  \`data-od-component\` attribute, every prop now has JSDoc, and \`TabPaneProps\` and
  \`TabPanesProps\` are exported from their component files and from the package
  root (\`TabPanes\`' props type was previously declared but not exported at all).

### Patch Changes

- fc6f7c9: Fix three critical axe failures on \`AutoSuggest\`:
  
  - The element holding \`role="combobox"\` now carries \`aria-controls\` alongside
    \`aria-owns\`, satisfying \`aria-required-attr\`. Both are set only while the
    listbox is in the DOM, so a collapsed combobox no longer points at an id that
    does not exist.
  - The suggestion flyout's \`Positioner\` no longer duplicates the list's \`id\` and
    \`role="listbox"\`. The \`<ul>\` is now the only listbox and the only element with
    that id, so \`aria-owns\` and \`aria-controls\` resolve to the real list instead
    of its wrapper.
  - The clear button and the fullscreen close button have accessible names, and
    the clear button is explicitly \`type="button"\` so it cannot submit a
    surrounding form.
  
  No public API change.

## 6.2.0

### Minor Changes

- c5961f0: Add \`StackedBarChart\` and \`DonutChart\` (AG-22543).
  
  Overdrive draws the charts with its own code. The package has no new
  dependencies, and the charts do not use \`react-aria\`.
  
  - \`StackedBarChart\` stacks the values of each series in one column for each
    period. Each column shows its total. The Y axis starts at 0 and uses steps of
    1, 2, 2.5 or 5 times a power of 10.
  - \`DonutChart\` shows the share of each category in a ring, with the total in the
    centre and a legend with the value and the share of each slice. A slice of 0
    has no mark and no tab stop, but the legend shows it. When all values are 0,
    it shows \`emptyLabel\`.
  - Each chart has three parts, as a modal does: a header with \`title\` and
    \`description\`, the body, and a footer with the legend. Without \`title\` there
    is no header. \`titleAs\` sets the heading level of the title (default \`h2\`).
  - \`hideLegend\` removes the footer legend.
  - On \`DonutChart\`, hover or focus on a slice shows a tooltip with the name, the
    value and the share of the slice. \`hideTooltip\` (default \`false\`) removes the
    tooltip. With \`hideLegend\`, the tooltip always shows, because it is then the
    only text for the slices.
  - The charts have no border or card. To show a chart in a card, put it in a
    container with a border.
  - A negative, \`NaN\` or infinite value counts as 0.
  - Hover or keyboard focus shows the details of a column or a slice and dims the
    other bars, slices and legend swatches. The text does not dim, so it keeps the
    WCAG AA contrast. The chart is one tab stop. The arrow keys, Home and End move
    between the items. Escape closes the tooltip and does not close an enclosing
    modal. The column tooltip stays inside the chart, and the donut tooltip stays
    inside the viewport.
  - The charts have no fixed words, locale or currency. All words, the value
    formatters and the series colours come from props. The charts join the parts
    of the screen reader names with commas, and the donut legend shows the share
    in parentheses.
  - Screen readers read the name of the chart and the name of each column or
    slice, with its values. The charts have no table view.
  - A 2px gap in the background colour separates the touching slices and segments,
    so that two colours with almost the same lightness stay apart.
  - In forced colours mode (Windows high contrast), the bars, the slices and the
    swatches keep the series colours.
  - The width follows the container.
  
  An MFE that imports both charts grows by approximately 5.9 KB gzip JS and 1.3 KB
  gzip CSS. One chart alone adds approximately 4.3 KB gzip JS. An MFE that does
  not import the charts does not change.
- 4abc9d3: fix(Table): paint the row hover wash on the cells
  
  The wash was a \`z-index: -1\` pseudo-element on the hovered cell, stretched to
  \`left/right: -1000%\` so it escaped its own cell and resolved against the
  \`<table>\`. That only held while no cell formed a stacking context. Any cell with
  a \`transform\`, \`position: sticky\` plus a \`z-index\`, an \`opacity\` below 1 or
  \`isolation: isolate\` trapped it, and the trapped pseudo-element then painted its
  full row width _over_ the columns beside it — blanking their text and
  intercepting their pointer events.
  
  \`TableRow\`'s entrance animation triggered exactly that. It ran with
  \`animation-fill-mode: both\`, so every cell retained the final keyframe for the
  life of the page; a retained frame is an animated value, and the interpolation
  stack normalises even \`transform: none\` to \`matrix(1, 0, 0, 1, 0, 0)\`. Any row
  with \`staggerIndex\` set was therefore unreadable on hover.
  
  The wash is now a \`background-color\` on the cells themselves, selected with
  \`tr[data-hover]:has(> [data-hover]:hover)\`. A cell's own background cannot be
  trapped by a stacking context, so the whole class of bug goes — including a
  consumer-applied sticky column, which previously hid its own row.
  
  Two consequences worth noting:
  
  - The \`DataTable\` override that pinned the pseudo-element to \`left/right: 0\` is
    removed. It had lower specificity than the rule it meant to beat and had never
    applied, so the overflow it documented was still live: hovering inflated the
    scroll container's \`scrollWidth\` to roughly 11,800px against a 1,888px client
    width. \`DataTable\` now gets a correct full-row wash and no phantom scroll.
  - \`TableRow\`'s entrance animation uses \`backwards\` rather than \`both\`. Rows
    still stay hidden through their stagger delay and the entrance is visually
    unchanged, but cells no longer retain a transform once they have arrived.
  
  The wash is emitted into the \`component\` cascade layer. Unlayered CSS beats
  every layer whatever its specificity, so a consuming app's own cell background —
  a selected row, a status colour — still wins. That ordering matters here because
  the row-wide selector resolves to a specificity of (0,6,1): \`:has()\` contributes
  its most specific argument, and an ordinary \`.selected > td\` at (0,1,1) would
  otherwise lose to it. An inline \`style\` background wins as it always has.
  
  Alongside the fix, the Table components pick up the house component contract:
  \`testId\` on all five, \`data-od-component\` on \`TableRowGroup\` and
  \`TableHeadCell\`, JSDoc on every prop, and a \`:focus-visible\` ring on the
  sortable column header, which previously had none — \`Box as="button"\` resets
  \`outline\` to \`none\` and nothing added one back. The entrance animation now
  respects \`prefers-reduced-motion\`.
  
  \`TableProps\`, \`TableCellProps\`, \`TableHeadCellProps\`, \`TableRowProps\` and
  \`TableRowGroupProps\` are now exported, so consumers can type their own wrappers.
  That additive export surface is what makes this a minor rather than a patch.

## 6.1.0

### Minor Changes

- 0c9a094: \`Modal\`: close on \`Escape\`, with a \`closeOnEscapeKeyDown\` opt-out.
  
  \`Modal\`, \`MinimalModal\` and \`StandardModal\` are the library's only
  \`aria-modal="true"\` dialogs, and none of them closed on \`Escape\` — the WAI-ARIA
  dialog convention, and the one dismissal route a keyboard user has.
  \`onRequestClose\` has always declared an \`'escapeKeyDown'\` reason; nothing ever
  dispatched it.
  
  - While a modal is open, a document-level \`keydown\` listener fires
    \`onRequestClose('escapeKeyDown')\` on \`Escape\`. The listener is detached on
    close and on unmount.
  - Only the top-most open modal responds, so one keypress can't dismiss a stack.
  - \`closeOnEscapeKeyDown\` defaults to \`true\`. Set it to \`false\` on a modal the
    user must not be able to dismiss with the keyboard.
  - \`StandardModal\` and \`MinimalModal\` forward the prop.
  
  The rendered DOM is unchanged, and no API was removed or renamed — \`Escape\`
  simply reaches the \`onRequestClose\` handler consumers already pass.

## 6.0.2

### Patch Changes

- 8372906: fix(StepProgress): space the horizontal steps evenly instead of by label width
  
  The horizontal \`steps\` layout was a flex row where each step was as wide as its
  own label and the caret sat in a fixed 20px cell glued to the end of it. The
  distance between two circles therefore came out as \`½ labelA + 20 + ½ labelB\` -
  a different number at every joint, and no caret at the midpoint of the pair it
  joined. On a five-step row reading
  \`Account / Business / Fleet / Payment / MIC Setup\` the gaps measured 84 / 72 /
  71 / 90.
  
  The list is now a \`grid\` with \`grid-auto-columns: 1fr\` at \`width: max-content\`.
  Because the container is intrinsically sized, equal \`fr\` tracks resolve to the
  widest step's content rather than to a share of the container, so every column
  comes out the same width and the row still hugs its labels exactly as it did
  before. The caret keeps its own box but pulls back half its width either side,
  so its cell nets to nothing: the step takes the whole column, and the caret is
  drawn straddling the seam between two columns - which is the midpoint of the two
  circles either side of it. The same five steps now measure 116 / 116 / 116
  / 116.
  
  Nothing is hardcoded and nothing is configured - the spacing is derived from the
  copy, so it follows a translation or a content change on its own. The one floor
  is structural: each step reserves the connector's own width either side of
  itself, which stops a row of one-word labels collapsing onto the circle and
  tucking the caret underneath it. A row labelled \`A B C D\` comes out at a 72px
  pitch; a row with \`Payment authorisation\` in it comes out wider, still even.
  
  No prop, type or DOM change - \`layout\`, \`size\`, \`hideLabels\` and the \`stages\`
  variant are untouched, and the \`vertical\` layout still lays out in flow. The
  rendered markup is identical; only the class names moved.
  
  Downstream, a horizontal sequence gets wider by the reserved connector width at
  each end and its steps redistribute. Anything that measured the component's box
  or leaned on the old uneven pitch will shift; anything that just drops it into a
  container will not.
- 8372906: fix(StepProgress): make the current step's number readable on a dark surface
  
  In the \`onDark\` variant the selected circle fills with \`green-500\` (\`#00dda5\`)
  and sets its number to \`color.foreground.reverse\` - white. That pair measures
  1.77:1, well under the 4.5:1 AA floor for text, and on a 32px circle it is the
  one glyph in the sequence a user cannot read.
  
  The contrast guide already in the repo names the answer:
  \`lib/themes/base/contrastGuide.ts\` lists \`gray-900\` as the only approved
  foreground on \`green-500\`, \`green-600\`, \`green-400\` and \`green-300\`. The
  selected circle now takes \`color.foreground.primary\`, which resolves to that
  same \`gray-900\` and measures 8.73:1.
  
  Nothing else moves. The light-mode selected circle is unchanged - white on
  \`background.reverse\`, around 15:1 - as are the unselected circles, the labels,
  the connectors and the \`stages\` variant. \`neutral\` and \`flat_red\` override
  neither token, so the fix carries to every theme.
  
  Visual only - no prop, type or DOM change. Any MFE rendering
  \`StepProgress onDark\` picks it up on upgrade with no code change; the one
  visible difference is that the current step's number goes from white to dark
  navy.

## 6.0.1

### Patch Changes

- 3c0a2ee: Restore the build output in the published package. 6.0.0 shipped without \`dist/\`
  because Changesets 3 publishes through \`yarn npm publish\`, which does not run
  \`prepublishOnly\`. The build now runs from \`prepack\`, and the publish job refuses
  to publish a tarball that is missing \`dist/\`.

## 6.0.0

### Major Changes

- 1320069: feat(TextLink)!: drop the legacy link token
  
  \`TextLink\` no longer reads \`typography.colour.link\`. The label, the resting
  underline and the \`muted\` hover flood all come from \`color.link.primary\`, and
  the muted label from \`color.foreground.tertiary\`.
  
  **The default link colour changes from green-600 \`#01C68C\` to green-800
  \`#18856F\`.** This affects every \`TextLink\` that does not pass \`variant\`, with no
  opt-out — the legacy token is gone rather than deprecated.
  
  Why: \`#01C68C\` is 2.22:1 on white and fails WCAG AA (4.5:1) for body text.
  \`#18856F\` clears it, and is the value \`--od-color-link-primary\` already holds.
  
  No API change — nothing to migrate, but link colour shifts wherever \`TextLink\`
  is used, including every markdown link rendered through \`MarkdownRenderer\`.
- 1320069: feat(TextLink)!: add linked-text variants, and move the link colour onto
  \`color.link.primary\`
  
  \`TextLink\` gains two new optional props:
  
  - \`variant?: 'primary' | 'secondary' | 'critical'\` — opts into the linked-text
    appearance, wired to the existing \`color.link.*\` tokens. The underline is
    drawn in every state, including at rest. On hover and press, \`primary\` and
    \`critical\` move the label and underline together, while \`secondary\` holds its
    label and moves only the underline.
  - \`disabled?: boolean\`
  
  \`disabled\` applies to the \`variant\` appearance only. It now also prevents
  activation: \`aria-disabled\` and \`tabIndex={-1}\` are advisory, and the
  stylesheet's \`pointer-events: none\` stops only the mouse, so a programmatic
  click previously still navigated and still ran the handler.
  
  **Linked text is opt-in.** With \`variant\` unset, \`TextLink\` keeps its previous
  shape — same hover-only underline, trailing icon, default \`weight\` and size
  passthrough.
  
  ⚠️ **Breaking: every existing \`TextLink\` changes colour.** The default path no
  longer reads \`typography.colour.link\`; its label, resting underline and \`muted\`
  hover flood now come from \`color.link.primary\`:
  
  |        | colour              | contrast on white           |
  | ------ | ------------------- | --------------------------- |
  | before | green-600 \`#01C68C\` | 2.22:1 — **failed** WCAG AA |
  | after  | green-800 \`#18856F\` | 4.54:1 — passes             |
  
  This is an accessibility fix rather than a restyle, but it is visible on every
  link in every consuming app, so it ships as a major. Nothing needs to change at
  the call site.
  
  \`color.link.primary\`, \`secondary\`, \`hover\` and \`pressed\` are surface-aware: a
  painted \`Box\` repoints each at the value that suits its own fill, so linked text
  inside a dark \`Box\` clears AA without an opt-in.
  
  \`critical\` is the exception — red-700 \`#B51E1A\` is 2.32:1 on \`#212338\`, and it
  has no dark counterpart yet. Prefer \`primary\` or the default appearance for a
  destructive link on a painted dark surface.

### Minor Changes

- 768d084: fix(tokens): give \`color.link.secondary\` a dark-surface value
  
  \`secondary\` linked text held its label in \`color.link.secondary\`, which is
  gray900 \`#212338\` in every theme. On a painted dark surface the label is the
  fill: **1:1**, invisible, against the 4.5:1 WCAG 1.4.3 asks of body text. Only
  \`primary\` (and the two state colours) followed the surface.
  
  \`color.link.secondaryOnLight\` and \`color.link.secondaryOnDark\` are added
  alongside the existing \`primaryOn*\` pair, and a painted \`Box\` now repoints
  \`color.link.secondary\` at whichever suits its own fill — the same mechanism,
  with no opt-in and no class to remember.
  
  | theme      | on light              | on dark         |
  | ---------- | --------------------- | --------------- |
  | \`base\`     | gray900 \`#212338\`     | white \`#ffffff\` |
  | \`neutral\`  | inherits base         | inherits base   |
  | \`flat_red\` | its gray900 \`#263238\` | white \`#ffffff\` |
  
  Both measure 15.42:1 in \`base\` and 13.16:1 in \`flat_red\` on the surface they
  serve. The dark value is white because \`secondary\` is body ink rather than a
  brand colour, and white is the ink a dark surface already draws its body text in
  — it is not tenant-brandable, for the same reason \`secondary\` never was.
  
  Additive: two new tokens, and a value that was unreadable becomes readable.
  Nothing changes on a light surface, and no call site changes.
  
  \`critical\` still has no dark counterpart — red-700 \`#B51E1A\` is 2.32:1 on
  gray900. That one needs a rung from design rather than a value invented here.
- 1320069: fix(themes): make the pressed link state surface-aware
  
  \`color.link.primary\` was repointed per surface, but \`hover\` and \`pressed\` were
  not. Both were taken from lighter rungs of the same ramp, which gains contrast
  on a dark header and loses it on a white page — so every hovered and pressed
  link on a light surface sat below WCAG AA. Base pressed measured 1.62:1, flat
  red 1.80:1 and neutral 2.21:1, against the 4.5:1 the criterion asks for.
  
  - **New \`color.link.hoverOnLight\`/\`hoverOnDark\` and
    \`color.link.pressedOnLight\`/\`pressedOnDark\`**, repointed by a painted surface
    exactly as \`primaryOnLight\`/\`primaryOnDark\` already are. The dark-surface
    values are the ones the ramp already used, so nothing on a dark fill changes.
    On a light surface \`pressed\` moves from \`green400\` (1.62:1) to \`green900\`
    (8.51:1).
  - **Every value is a rung of the theme's own colour ramp** — no shaded hex
    outside the palette, so every swatch carries a name that matches Figma.
  - **\`hover\` keeps Figma's \`green700\` on both surfaces, and stays below AA on a
    light one** (2.81:1). This is a design decision on AG-20713, not an oversight.
    \`green800\` and \`green900\` are the only two greens in the gamut above 4.5:1 on
    white and \`primary\` owns \`green800\`, so an AA-safe hover had to take
    \`green900\` — the same value as \`pressed\`, which left the two states
    indistinguishable on a pale page. Separating them needs a new rung between
    \`green800\` and \`green900\`; until there is one, the underline carries the state
    alongside the colour.
  - \`useColorOverrides\` derives a tenant's state colours per surface rather than
    always lightening, and checks the result rather than assuming it. The step
    distance is still measured off base's own ramp; only the direction is now
    decided by the surface, which is what sent every branded hover and press the
    wrong way on light fills. A tenant's hover is AA-checked where base's is not,
    because an arbitrary brand hex has no ramp to be read off.
  - \`flat_red\`'s resting linked text moves off the brand green \`#00c400\`, which is
    2.36:1 on white — it can carry a fill but not text. The light surface takes
    \`green900\`, the only green in that ramp above 4.5:1 there; the dark surface
    keeps the brand value, which is already legible. Both of its light-surface
    _states_ stay under the line as a result: the resting colour holds the one
    legible rung, and there is nothing darker for a state to move to. Its
    \`color.link.critical\` moves from \`red700\` (\`#fb1e0d\`, 3.97:1) to \`red900\`.
  - \`neutral\` gains the state pairs in blue, and clears AA on every one.
  
  \`surfaceLinkVars.spec\` asserts the resting colour clears AA in every theme
  without exception, and records the expected AA result for each state per theme
  rather than exempting them — so a rung that drifts off the recorded answer fails
  a test in either direction, an unnoticed regression and a quiet fix alike.
  
  Read only by \`TextLink\`'s opt-in \`variant\` path and the surface vars, so the
  blast radius is linked text. No token name or prop is removed.
- 1320069: feat(themes): brand the \`color.link.*\` ramp per tenant and theme
  
  \`color.link.*\` was the only link token family that neither \`OverdriveProvider\`'s
  \`colorOverrides\` nor the alternate themes reached, so anything reading it
  rendered base green regardless of branding.
  
  - \`useColorOverrides\` now derives \`color.link.{primary,hover,pressed}\` from the
    tenant's \`linkColor\`, falling back to \`primaryBackground\` when no link colour
    is supplied — \`linkColor\` is the documented link override, so a brand that
    sets one expects linked text to follow it, and \`primaryBackground\` covers the
    common case where it is left unset. It is surface-corrected the same way
    \`color.interactive.link\` is, then \`hover\` and \`pressed\` step lighter by the
    same lightness deltas base uses between its own link states.
  - **New \`color.link.primaryOnLight\` and \`color.link.primaryOnDark\`.** A link's
    legibility is decided by the surface it sits on, and no one value clears AA on
    both a white page and a gray900 header. A painted surface now repoints
    \`color.link.primary\` at whichever of the pair suits its own fill, the same way
    it already repoints \`color.interactive.link\` at \`linkOnLight\`/\`linkOnDark\`.
    Without this, DS-2026 linked text on a dark surface renders the light value —
    base \`#18856f\` is 3.39:1 on gray900, where the legacy token it replaces was
    surface-corrected and cleared AA. Both leaves are tenant-derived.
  - \`neutral\` adds the brand trio in blue. Its gray and red ramps match base, so
    \`secondary\` and the \`critical*\` leaves stay inherited.
  - \`flat_red\` adds the full set, because it redefines every ramp it uses — an
    inherited \`secondary\` would be base's \`#212338\` rather than its own \`#263238\`.
  
  \`secondary\` and \`critical\`/\`criticalHover\`/\`criticalPressed\` are deliberately
  not tenant-brandable: one is neutral ink, the others are semantic danger reds.
  
  \`TextLink\` reads \`color.link.primary\` on both paths, so the surface pair applies
  to every link; \`secondary\`, \`hover\`, \`pressed\` and the \`critical*\` trio are read
  only by the opt-in \`variant\` path. No existing token name or value changes — the
  two new keys are additive.
- bf0bdd4: \`StandardModal\`: add optional \`footer\` slot rendered as a sticky footer with a
  1px top divider. The slot takes any node — inner spacing, buttons and
  close-on-click semantics are the consumer's, so a Save button that validates
  or awaits an async call never closes the modal before the work finishes.
  
  Add \`ModalFooter\`, the locked-down footer for the slot: one primary action and
  an optional secondary action, right-aligned with a 12px gap and standard
  padding. Button variant, size and ordering are fixed so every modal footer
  looks the same — only the labels and click handlers are the consumer's.
  
  Example:
  
  \`\`\`tsx
  <StandardModal
    isOpen={open}
    title="Add asset"
    onRequestClose={close}
    footer={
      <ModalFooter
        primaryLabel="Add asset"
        onPrimaryClick={submit}
        secondaryLabel="Cancel"
        onSecondaryClick={close}
      />
    }
  >
    {body}
  </StandardModal>
  \`\`\`
- e6b8ae0: \`TableRow\` and \`TableCell\` gain a \`hover\` prop to switch the hover background
  off.
  
  **Hover was always on.** Hovering any \`TableCell\` painted a grey wash across its
  whole row, with no way to opt out. Rows that are not interactive, or tables
  where the wash fought with a custom row background, had to override the
  pseudo-element from outside.
  
  **Now it is a prop.** \`hover\` defaults to \`true\`, so nothing changes unless you
  pass it. Set \`hover={false}\` on a \`TableRow\` to turn the wash off for every cell
  in that row, or on an individual \`TableCell\` to stop that one cell from
  triggering it. A cell always wins over its row, and the wash follows whoever
  switched it on: with the row's hover on, hovering a cell washes the full row as
  before; with \`<TableRow hover={false}>\` and a single \`<TableCell hover>\` inside,
  hovering that cell washes just that cell.
  
  The hover styles are keyed on a \`data-hover\` attribute, present when hover is
  enabled and absent when it is not. It is rendered on the \`<tr>\` (the row's own
  setting) and on each \`<td>\` (the cell's resolved setting); the row attribute is
  what widens the wash from the cell to the full row.
  
  Also in this release:
  
  - \`TableRow\` and \`TableCell\` accept \`testId\`, rendered as \`data-testid\` on the
    \`<tr>\` and \`<td>\`.
  - The \`<tr>\` carries \`data-od-component="table-row"\` and the \`<td>\`
    \`data-od-component="table-cell"\` for test and analytics selectors.
- 768d084: fix(TextLink): draw the underline on focus, not only on hover
  
  The established appearance rests with an invisible \`inset 0 0 0 0\` box-shadow
  and grows it to \`-2px\` on \`:hover\`. There was no \`:focus-visible\` in that rule,
  so the non-colour cue a pointer user gets for free never reached the keyboard.
  
  WCAG technique **F73** permits identifying a link by colour alone only where the
  link clears 3:1 against the surrounding body text **and** a non-colour cue
  appears on both hover and focus. At \`color.link.primary\` the link measures
  3.39:1 against body text, so the first half held — the missing focus cue is what
  broke it (SC 1.4.1).
  
  The hover rule now also matches focus, via the shared \`selectors.hover\` and
  \`selectors.focusVisible\` patterns rather than a bare \`:hover\`. Two consequences
  beyond the fix itself: the hover state is now forceable from a story with
  \`data-hover\`, and \`[data-hover]\` / \`[data-focus-visible]\` from React Aria are
  honoured the same way every other component honours them.
  
  Visible change is limited to the focused state of a link that was previously
  drawn with no underline at all. The resting and hover appearances are unchanged,
  and the linked-text \`variant\` path is untouched — it draws its underline in
  every state already.
  
  Covered by the \`FocusUnderline\` interaction story, which asserts the resting
  link has no \`-2px\` shadow and the focused one does.
- 768d084: fix(TextLink): make action-only links operable, and ring every link on focus
  
  Two keyboard defects, both reaching every consumer of the established
  appearance.
  
  **An action-only \`TextLink\` could not be reached at all.** \`TextLink\` always
  renders an anchor, and an anchor with no \`href\` has no tab stop, no implicit
  role and no activation behaviour — so a \`TextLink\` given only an \`onClick\` drew
  a control that no keyboard user could operate. Where there is no \`href\` and an
  \`onClick\` is present, the anchor now carries \`role="button"\`, \`tabIndex={0}\` and
  an Enter/Space keydown handler.
  
  \`role\` and \`tabIndex\` defer to whatever the consumer already set, so a trigger
  declaring its own \`role\` keeps it and gains only the tab stop it was missing.
  \`onKeyDown\` **composes** rather than defers: the consumer's handler runs first
  and Enter/Space activation follows unless that handler calls \`preventDefault\`.
  Deferring would have reintroduced the defect for exactly the consumers most
  likely to hit it — a combobox handling arrow keys, a flyout handling Escape —
  leaving a control that announces as a button and does nothing.
  
  An \`href\` link is untouched, and a disabled link keeps \`tabIndex={-1}\`.
  
  **The focus ring reached only the linked-text variants.** \`focusOutlineStyle\`
  was applied in the \`variant\` branch alone, leaving every link using the
  established appearance with no design-system focus indicator.
  
  Both branches now ring from \`color.link.primary\` rather than the shared
  \`focusOutline\`. The shared ring still draws from the legacy
  \`colours.foreground.link\`, which measures 2.22:1 on a white page against the 3:1
  WCAG 1.4.11 asks of a focus indicator — adopting it would have replaced the
  browser's own high-contrast default with something harder to see.
  \`color.link.primary\` is 4.54:1 there and already surface-aware. TextLink's ring
  is therefore a different green from every other component's until C-P9 moves the
  shared contract (docs/ds2026-plan/track-c.md §1.9), at which point the two
  reconverge.
  
  Additive — markup gains attributes on a shape that was previously inoperable,
  and no existing prop changes. The \`as\` path is untouched: it never received the
  root class list, and forwarding it now would restyle the consumer's own element.
- 1320069: feat(TextLink): add the standard component attributes
  
  \`TextLink\` now carries the attributes every Overdrive component is expected to
  expose:
  
  - \`data-od-component="text-link"\` on the rendered anchor.
  - A \`testId\` prop (\`TestIdProp\`), emitted as \`data-testid\`. On the \`as\` path it
    is passed straight through as \`data-testid\`, since the consumer's own element
    owns its \`data-od-component\`.
  
  Also adds the JSDoc that \`children\`, \`className\`, \`as\` and \`muted\` were missing.
  The \`className\` entry records a long-standing limitation rather than changing
  it: on the \`as\` path, \`className\` is only applied when \`variant\` is set.
  
  Additive — markup gains two attributes, and no existing prop changes.
- 5940b1e: Add \`StepProgress\`, the DS-2026 multi-step progress indicator, and the
  \`StepProgressItem\` primitive it composes.
  
  \`StepProgress\` shows the user where they are in a multi-step flow as a numbered
  sequence joined by connectors. Progress is linear and driven entirely by
  \`activeStep\` — the component holds no state. In the default \`steps\` variant
  there is deliberately no "completed" appearance, so steps already visited look
  the same as steps ahead.
  
  - \`layout\` runs the sequence \`horizontal\` (labels beneath) or \`vertical\` (labels
    beside), \`size\` switches between 32px and 24px circles, and \`onDark\` restyles
    it for a dark panel or hero.
  - \`hideLabels\` drops the labels to assistive technology only for widths neither
    layout survives; the labels stay in the accessibility tree.
  - \`variant="stages"\` draws the flat text-only row from the design's Stages set
    instead of circles: stage names separated by carets, the current one
    semibold, and — unlike the default variant — the stages ahead of the current
    one fade until the user reaches them.
  - Renders a \`nav\` landmark around an ordered list, with the current step's \`<li>\`
    marked \`aria-current="step"\`. The steps are not interactive — this reports
    position, it does not navigate.
  
  Additive: a net-new export that consumes only DS-2026 semantic tokens. Nothing
  existing changes.
- 219eb63: feat(ToggleButtons): honour the \`orientation\` prop
  
  \`orientation\` was declared, typed and forwarded to react-aria, but it was
  documented \`(_Not in use_)\` and never reached the CSS. Layout was decided
  entirely by a container query hardcoded to 640px, whose base was a stacked
  single column. Setting \`orientation="horizontal"\` therefore did nothing, and a
  group narrower than 640px always stacked.
  
  \`orientation\` is now \`'auto' | 'horizontal' | 'vertical'\`, defaulting to
  \`'auto'\`:
  
  - \`auto\` is exactly the previous behaviour - a group that is not \`iconOnly\`
    stacks once its own container is narrower than 640px.
  - \`horizontal\` and \`vertical\` are honoured at every container width, in the
    rendered layout as well as in \`aria-orientation\` and the arrow-key axis.
  
  It is now a recipe variant plus a \`data-orientation\` attribute on the group, so
  CSS decides the layout and JavaScript only resolves the accessibility axis. Two
  adjacent defects are fixed with it: the compact bound was \`max-width: 640px\`
  against a \`min-width: 640px\` row rule, so both matched at exactly 640px while
  the JS used a strict \`< 640\`; and the component JSDoc described the breakpoint
  as a tablet viewport width, when it is neither tablet (768px) nor a viewport
  query.
  
  \`ToggleButton\` also picks up the standard component attributes it was missing:
  \`data-od-component="toggle-button"\`, a \`testId\` prop emitted as \`data-testid\`,
  and an exported \`ToggleButtonProps\` type alongside \`ToggleButtonsProps\` in the
  barrels. Its inherited react-aria props are unchanged - nothing was redeclared
  or narrowed.
  
  Internally, react-aria's group ref now points at the element that actually
  carries \`groupProps\` rather than the outer container. The container element is
  still what \`useContainerWidth\` measures and still what a forwarded ref resolves
  to, so \`data-od-component\` and ref forwarding are unaffected.
  
  Additive and opt-in - the \`auto\` default reproduces current rendering, so no
  consumer changes. Downstream, \`fleet-booking-tickets-edit\` can drop the
  \`globalStyle\` rules in \`onChargeLineControl.css.ts\` that reach into this
  component's internal grid to force a horizontal layout.

## 5.0.0

### Major Changes

- a028c18, 25a7ab2, cacd72a: **Selection controls move onto Design System
  2026** 🎨

  \`Switch\`, \`CheckBox\` and \`Radio\` are rebuilt to the DS-2026 Figma spec. No
  prop is removed or renamed and there is nothing to change in your code — but
  every switch, checkbox and radio changes appearance in one release, which is
  why this is a major. The headline: selection controls are green now, and
  they got a little smaller.

  ### Changed
  - **Selection colour is green.** Unbranded \`Switch\`, \`Radio\` and \`CheckBox\`
    render \`#01c68c\` where they used to render near-black. If you brand via
    \`colorOverrides\` this doesn't affect you: \`primaryBackground\` still drives
    the fill, and the tick, dot and handle on top of it are still derived from
    your colour for contrast. Only the fallback changed.
  - **Controls are smaller.** Switch goes from 46×24 to 38×20, the CheckBox
    box from 24px to 20px and the Radio ring from 24px to 20px. The 48px row
    and 48×44 hit area are unchanged for CheckBox and Radio, so nothing
    reflows around them — but a layout hand-tuned around the old switch
    footprint will re-flow, so glance at any screen with a switch in a list or
    a form row.
  - **Hover no longer looks like "on".** Hovering an off control shows a pale
    brand wash (\`color.brand.subtle\`) and a brand border instead of flooding
    with the accent colour — people were toggling switches that were already
    where they wanted them. Switch hover also stops sticking after a tap on
    touch devices.
  - **Disabled finally looks disabled.** Controls paint their own disabled
    fill and border instead of a 60% opacity fade over the whole row; the fade
    now sits on the label only. A selected disabled switch no longer reads as
    live.
  - **A selected \`FilterChip\` stops sharing the brand token.** It stays
    near-black with white text — white label text on the new green would fail
    WCAG AA — so a tenant's \`primaryBackground\` no longer tints a selected
    chip.
  - **\`CheckBox.css.ts\` and \`Radio.css.ts\` move into the \`component\` cascade
    layer**, matching Switch. An unlayered MFE override that used to lose to
    these components will now win. That is the intended direction — it is what
    makes them themable without \`!important\` — but if you were fighting these
    rules, your override may suddenly take effect.
  - Radio's exported class names changed: \`radio\` / \`radioSelected\` / \`inner\` /
    \`innerSelected\` are now \`ring\` / \`dot\` / \`size\`. State on CheckBox and
    Radio is expressed as data attributes (\`data-active\`, \`data-disabled\`,
    \`data-size\`, \`data-indeterminate\`) — a styling and test hook, not API.

  ### Added
  - **A \`size\` prop** on all three controls: \`medium\` (the default) and
    \`small\`. For radios it sits on \`RadioGroup\` — a group is one size in
    practice — and an individual \`Radio\` can still override it.
  - \`SwitchProps\`, \`RadioProps\` and \`RadioGroupProps\` are now exported from
    the package root (joining \`CheckboxProps\`), so you can type your own
    wrappers.
  - \`color.brand.subtle\` joins the theme contract as the pale companion to
    \`brand.solid\`, derived at runtime for tenants branding via
    \`colorOverrides\`.
  - The roots carry \`data-od-component\` (\`switch\`, \`checkbox\`, \`radio\`,
    \`radio-group\`), and \`testId\` / \`odComponent\` now reach them.

  ### Fixed
  - \`aria-label\` and \`aria-labelledby\` now reach the native input on
    \`CheckBox\` and \`Radio\`. They were silently dropped, so a control rendered
    without \`children\` had no accessible name at all.
  - The unchecked tick and unselected dot are \`transparent\` rather than
    painted white — the old trick became visible once hover gained a fill.

## 4.65.0

### Minor Changes

- 57e93e0: Derive the tenant \`linkColor\` per surface instead of writing it
  verbatim.

  \`colorOverrides.linkColor\` reaches the app as a single inline CSS var on the
  provider, so one value had to serve both a white page and a \`gray900\` header —
  and no colour clears 4.5:1 on both. A brand supplied as a button fill (a
  colour picked to sit _behind_ white text) could land as low as 1.6:1 as link
  text. Because \`focusOutline\` reads the same token, that also took every focus
  ring in the library below WCAG 1.4.11.

  \`useColorOverrides\` now shades the supplied colour away from each surface
  until it clears 4.5:1, preserving hue: a light brand darkens for pale surfaces
  and is left alone for dark ones, a dark brand does the reverse. A brand
  already legible on a surface is passed through untouched. If a hue cannot get
  there without ceasing to be the brand, that side keeps the theme's own link
  colour and warns in development.

  New \`color.interactive.linkOnDark\` token holds the dark-surface value; its
  base value is the current link colour, so unbranded consumers are unchanged.

  New \`darkSurface\` class (exported from \`@autoguru/overdrive/styles\`) opts a
  dark-filled region into that value for its subtree — links and focus rings
  both follow:

  \`\`\`tsx
  <Box as="header" backgroundColor="gray900" color="white" className={darkSurface}>
  \`\`\`

## 4.64.1

### Patch Changes

- f6d4a27: Calendar: finish the DS-2026 token repoint. Replace the last legacy
  reference, \`border.colours.light\`, with \`color.interactive.borderMuted\` on the
  disabled nav-button border (gray200 \`#eef0f2\` in base, neutral and flat_red —
  the semantic key is not tenant-overridden, so the computed value is identical
  in all three themes), and rename \`borderRadius: 'md'\` to the DS-2026 \`small\`
  on day cells and nav buttons (same 8px in base/neutral; both resolve to \`none\`
  under flat_red).

  Pixel-neutral in every theme. Blast radius: Calendar and its only consumer,
  DatePicker.

- 4b92ee6: Portal: apply the provider's \`colorOverrides\` to the themed wrapper,
  alongside the theme class it already sets. Custom properties inherit down the
  DOM, not the React tree, so a portalled subtree — mounted as a child of
  \`<body>\`, outside \`<div data-od-component="provider">\` — was falling back to
  base-theme tokens. A branded tenant saw its colour on in-flow UI but not on
  any floating surface: the same component rendered branded in place and default
  mint once portalled.

  \`overrideStyles\` was already on the theme context and read by nothing; this is
  the first consumer.

  Blast radius: every portalled component — \`Drawer\`, \`Modal\`,
  \`Toaster\`/\`Toast\`, \`Positioner\` (so \`DropDown\` and popovers) and \`AutoSuggest\`
  — now inherits the brand. No-op for unbranded apps: \`useColorOverrides\`
  returns \`{}\` with no overrides and \`assignInlineVars\` drops undefined values,
  so React renders no \`style\` attribute at all. No new DOM node, no class
  change, and portals mount where they always did, so stacking and layering are
  untouched.

  \`noThemedWrapper\` (opt-in on \`Modal\` and \`StandardModal\`) renders no wrapper,
  so it still cannot carry the brand — documented on the prop.

## 4.64.0

### Minor Changes

- 62b164f: Add FilterChip component (DS-2026): interactive filter chip in
  select, numeric, simple and add shapes, with hover/selected/focus states and a
  removable \`×\`.

  Also overrides \`color.focus.ring\` in the \`neutral\` and \`flat_red\` themes so it
  tracks each theme's existing focus colour, matching the ring every other
  component draws through \`focusOutlineStyle\`.

  FilterChip's own focus indicator draws in \`color.info.foreground\` instead:
  both the ring and a border swap, so the two always agree. This is the first
  component on the DS-2026 focus colour, so its focus reads blue where other
  components are still theme-green. The shared token moves later, since
  retheming it shifts the ring on everything at once.

- bfce956: Add \`appearance="segmented"\` to Tabs (DS-2026): an equal-width,
  bordered segmented control with a filled selected segment, per the Figma
  "Toggle navigation" component. \`stretch\` is implied, so the tab list always
  lays out as flex; \`scrollable\` is rejected with an invariant, since overlapped
  borders and end radii cannot survive scrolling.

  The default stays \`'underlined'\`, so no consumer picks up the new style
  implicitly. The three existing appearances keep their layout and
  selected-state styling; the one change that reaches them is the idle text
  colour, below.

  Also completes the DS-2026 token migration for Tabs (Track C, W3c-P4). The six
  remaining legacy \`colours.*\` references in \`Tab.css.ts\` move to their semantic
  equivalents, and the idle tab colour moves off
  \`textStyles({ colour: 'light' })\` onto \`color: 'secondary'\` — passing the
  modern \`color\` prop suppresses the legacy colour class entirely rather than
  falling back to its default.

  The six \`Tab.css.ts\` swaps all resolve to the same hex on the base theme, so
  those are visually unchanged. **Idle tab text is the one intentional pixel
  change:** it darkens from gray600 \`#5c6172\` to \`color.foreground.secondary\`
  \`#484c5f\`, which lifts contrast against white from 6.4:1 to 8.6:1. Because the
  colour sits on the shared \`Tab\` element, it reaches the appearances that do
  not set their own: \`underlined\` (the default) and \`minimal\`. \`pill\` and
  \`segmented\` declare their own idle colour and are unaffected. Selected tabs
  are unchanged throughout, as is layout.

  Tabs is now free of legacy \`colours.*\` references. Two of the repointed keys
  (\`colours.background.light\`, \`colours.background.neutral\`) are ones tenant
  themes override, and some sibling components still retain them for that reason
  — so the indication badge on a tenant-themed MFE now takes the base value
  rather than the tenant's. That is the intended direction here: the goal is a
  Tabs component with no legacy token references left, not a partial migration.

  The \`flat_red\` theme is the one exception. Semantic \`color.*\` tokens are
  pinned to the base palette in every theme, whereas legacy \`colours.*\` resolved
  through each theme's own gray ramp — and \`flat_red\` ships a different one
  (\`#263238\` rather than \`#212338\`). Tab chrome therefore renders base-grey
  under that theme. Nothing consumes it: its only dependents are the
  unreferenced \`ampolTheme\` and \`smartFleetTheme\` packages.

  Additionally exports \`TabsProps\`, \`TabProps\`, \`TabListProps\` and
  \`TabAppearance\`, which were previously unreachable from the package root.

### Patch Changes

- e9f0859: Alert: migrate the intent text colour from the legacy
  \`typography.colour\` ramp (\`sprinklesLegacyText\`) to the semantic
  \`color.{info,success,warning,alert}.foreground\` tokens, and replace the
  deprecated \`borderRadius="1"\` with \`xsmall\` (same 4px).

  Rendered output is unchanged except \`information\`, which moves from blue500 to
  blue600 (\`color.info.foreground\`). Alert was the last direct consumer of
  \`sprinklesLegacyText\`; the utility itself remains exported until v5.

## 4.63.0

### Minor Changes

- d4eed2f: feat: let a tenant brand colour reach selection controls, links and
  an outlined button (AG-20614)

  Extends the existing \`OverdriveProvider\` \`colorOverrides\` mechanism so a
  tenant's brand colour reaches the surfaces that should carry it, instead of
  adding a second theming system alongside it. Additive throughout — with no
  \`colorOverrides\` supplied, every theme renders exactly as before.

  **New tokens** — \`color.brand.{solid,onSolid}\`. \`solid\` is the accent behind a
  selection control's on-state; \`onSolid\` is the contrast-safe glyph placed on
  it. Both are seeded to the values their consumers already rendered
  (\`color.foreground.primary\` and \`color.background.default\`), so the base,
  \`flat_red\` and \`neutral\` themes are byte-identical. They exist as their own
  pair rather than reusing \`color.foreground.primary\`, which is body-text ink
  shared with nine unrelated components — branding it would recolour every piece
  of primary text.

  **Selection controls** — Switch's toggled track, Radio's selected ring and
  CheckBox's checked box now read \`color.brand.solid\`, and their handle / dot /
  tick read \`color.brand.onSolid\`. Previously all three were hard-wired to the
  body-text colour and could not follow a brand at all.

  **New \`outlined\` prop on \`Button\`** — transparent fill, brand border, brand
  label, for \`variant="primary"\`. It reads the \`color.button.primary.outlined.*\`
  tokens shipped in AG-20609, which no component consumed until now. Ignored
  when \`minimal\` is set, since the two are opposites.

  **New \`linkColor\` override key** — brands \`TextLink\`, \`Anchor\` and every focus
  ring in the library. Deliberately separate from \`primaryBackground\` rather
  than derived from it: a colour chosen as a fill behind white text is often
  illegible as link text, and link colour also drives the focus ring across 14+
  components. Pass it explicitly to opt in.

  **Fixes**
  - \`primaryBackgroundMild\` and \`primaryBackgroundStrong\` were derived with
    identical arguments and resolved to the same colour. \`OverdriveProvider\`
    also passed \`theme.vars.mode\` into that derivation — the CSS var _reference_
    string \`var(--od-mode)\`, never \`'light'\` — so the light/dark branch was dead
    and both shades came out 10% _darker_ than the brand. \`mild\` and \`strong\`
    now move in opposite directions, and the provider passes the resolved
    \`theme.tokens.mode\`.
  - The DOM colour validation used \`Option\`, a browser global, and failed closed
    when it threw. Under SSR that stripped every override, so a branded page
    shipped no inline custom properties and only picked up its brand on
    hydration. Off the browser the value is now accepted and left to the browser
    to parse.
  - An explicit \`primaryForeground\` is no longer used for the selection
    controls' tick/dot/knob when it fails 3:1 against the brand fill. A tenant
    pairing a light brand with white button text would otherwise have got a
    white tick on a light checkbox — worse than the fixed dark ink those
    controls had before they followed the brand at all. Buttons still use the
    supplied colour, since that is the tenant's stated pairing.
  - When \`primaryForeground\` is omitted, the primary button's label now takes
    the derived on-brand colour instead of the theme's own foreground. A tenant
    passing only \`primaryBackground\` previously kept a white label, which is
    unreadable on a light brand — and contradicted the prop's own documentation.
  - Contrast decisions are made against the active theme's page background and
    body ink rather than the base theme's white/near-black pair, so a theme that
    changes either gets decisions made against what it actually renders.
  - An unrecognised theme \`mode\` now degrades to light rather than dark.
  - \`StyledButtonProps.isLoading\` was typed as \`ButtonIsFullWidth\`. It is now
    \`ButtonIsLoading\`. Both resolve to \`boolean\`, so this is a documentation fix
    rather than a behavioural one.
  - \`useColorOverrides\` pruned invalid colours by \`delete\`-ing keys off the
    caller's prop object, mutating state that consumers commonly hold in a
    GraphQL cache. It now copies first. As a side effect the provider's memo is
    no longer permanently busted by an invalid override.
  - Contrast and validation warnings are deduplicated. The provider is memoised
    on a deep compare that includes \`children\`, so they previously repeated for
    the life of the page.

  **What actually changes for consumers already passing \`primaryBackground\`**

  \`strong\` is byte-identical, so the solid primary Button's hover and active
  states do not move. The one changed legacy value is \`mild\`, which flips from
  10% darker to 10% lighter. Its consumers are
  \`<Button variant="primary" minimal>\`'s hover background — where \`strong\` text
  on a \`mild\` fill was previously a 1:1 contrast ratio, i.e. an invisible label
  — plus \`BulletText\`'s background. No branded app currently renders either.

  The visible change for branded tenants is the intended one: Switch, Radio and
  CheckBox on-states now follow the brand instead of staying a fixed dark ink.
  That applies wherever \`primaryBackground\` is already supplied, without those
  apps opting in, so it is worth flagging to the tenant owners before release.

## 4.62.0

### Minor Changes

- dd1be47: feat: align radius \`2xl\` and space \`0\` to the DS 2026 spec (AG-20609)
  - **Radius \`2xl\` (24px)** is now an active DS 2026 token for modals — it was
    already 24px but flagged deprecated/pending; no value change.
  - **Space \`0\` is now 2px** (was 0px), matching the Figma space scale where the
    smallest step is 2px.

  BREAKING (behavioural) — space \`0\` was \`0px\` and is now \`2px\`. Every use of
  the \`0\` spacing value (\`padding="0"\`, \`gap="0"\`, \`margin="0"\`, \`--od-space-0\`)
  now renders 2px instead of nothing, across Overdrive and any MFE. Use the
  \`none\` token for true zero. Snapshots are unaffected (atom class names are
  keyed by value name, not px), so this won't surface in tests — audit \`"0"\`
  spacing usages and switch true-zero cases to \`none\`.

- dd1be47: feat: complete DS 2026 theme colour tokens to match Figma (AG-20362)

  Aligns the code's \`color.*\` theme tokens with the finalised Figma "Theme
  colours" collection (naming and structure decisions confirmed with design),
  and rebuilds the Foundation → Theme Colours Storybook page to mirror Figma's
  groups 1:1.
  - \`color.foreground\`: \`tertiaryInactive\` → \`tertiary\`, \`tertiaryInactiveLight\`
    → \`placeholder\`.
  - \`color.focus\`: new group with \`ring\`.
  - Feedback statuses now share one structure — \`info\`/\`alert\` gain a
    \`backgroundStrong\` + \`backgroundSubtle\` pair (was a single \`background\`);
    \`success\`/\`warning\` renamed \`backgroundDark\`/\`backgroundLight\` →
    \`backgroundStrong\`/\`backgroundSubtle\`.
  - \`color.button\`: solid gains a \`pressed\` fill and outlined gains a \`text\`
    colour (the shipped \`border\` keys are unchanged); new
    \`disabled.{fill,text}\`.
  - \`color.link\`: new top-level group (lifted out of \`button.linkedText\`). Link
    hover/pressed — and their critical variants — were swapped so hover darkens
    relative to pressed.
  - \`color.illustration\`: new group (bright/dark side, fills, outline, shadow,
    white, yellow accents).

  Only the \`foreground\` and feedback-\`background\` renames touch tokens that
  actually shipped (v4.60.0, still in v4.61.0):
  \`--od-color-foreground-tertiary-inactive\`/\`-light\` →
  \`-tertiary\`/\`-placeholder\`, and
  \`--od-color-{success,warning}-background-{dark,light}\` plus
  \`--od-color-{info,alert}-background\` → \`…-background-{strong,subtle}\`. These
  have no consumers in this repo or the MFE monorepo (verified), so this ships
  as a \`minor\` under the DS-2026 preview-token convention (preview \`color.*\`
  tokens may be renamed within the major). Everything else is additive or
  net-new — \`focus.ring\`, \`button.{pressed,text,disabled}\`, and the \`link\` and
  \`illustration\` groups (the intermediate
  \`borderPressed\`/\`borderText\`/\`linkedText\` names only ever existed on this
  in-flight branch, never in a release). Component snapshots were regenerated
  for shifted vanilla-extract atom class names — no behavioural change.

## 4.61.0

### Minor Changes

- 6c0c6a3: Add custom React content support to Tooltip while preserving the
  standard label surface, and allow Button triggers to expose tooltip
  descriptions.

## 4.60.0

### Minor Changes

- 278573c: **New design token foundations** 🎨

  This release brings in a fresh set of colour, typography, spacing and
  elevation tokens. Nothing looks different after you upgrade. The old tokens
  all still work, so you can move your screens over to the new ones whenever it
  suits you, one component at a time. There's no big-bang migration to plan for.

  ### Added
  - **Colour.** Refreshed colour ramps, with \`lib/themes/base/colours.ts\` as the
    one place they live. Also adds semantic tokens you can reach for by meaning
    rather than by shade (\`foreground\`, \`background\`, \`border\`, \`info\`,
    \`success\`, \`warning\`, \`alert\`), button colour tokens, and a contrast guide
    (\`contrastGuide\`) that's checked against WCAG AA in the tests.
  - **Typography.** New named text styles on the \`size\` prop of \`Text\`,
    \`Heading\`, \`textStyles()\` and \`typography()\`: \`h1\`–\`h4\` for headings and
    \`p1\`–\`p4\` for body copy. Also exported as \`TEXT_STYLES\`, \`NamedTextStyle\`
    and \`namedTextStyleMap\`.
  - **Font weights.** Added a \`medium\` (500) weight. The full scale is now
    \`normal\` 400, \`medium\` 500, \`semiBold\` 600, \`bold\` 700.
  - **Spacing.** New space scale tokens.
  - **Radius and elevation.** New radius aliases, a 20px radius, and \`z1\`–\`z4\`
    shadows.
  - **Sprinkles.** The colour ramp and the semantic tokens are now available on
    \`color\`, \`backgroundColor\` and the \`border*Color\` props.
  - **Storybook.** New Foundation pages for Typography and the Contrast Guide.

  ### Changed
  - **\`semiBold\` is now 600 instead of 500.** We repointed the components that
    used it to \`medium\`, so they look exactly the same as before. The only thing
    to watch: if your own code sets \`weight="semiBold"\`, it'll now render
    heavier at 600. Switch it to \`weight="medium"\` if you want the old 500.
  - Rewired a lot of components to use the new semantic colour tokens under the
    hood (inputs, buttons, tabs, tooltips, menus and overlays, tables and grids,
    modals and containers, progress indicators, text and list components, date
    fields). It renders identically on every theme, and none of the public props
    changed, so you shouldn't notice anything.

  ### Deprecated
  - The old colour setup (\`colours.*\`, \`typography.colour\`, the legacy sprinkles
    colour props, and some duplicate radius keys) is on its way out. It all
    still works and stays until the next major version. For now ESLint just
    warns if you reach for it in new code; that'll become an error once
    everything is moved over.

  ### Removed
  - The \`black\` ramp is gone. Use \`gray900\` instead. If you're still on
    \`backgroundColour="black900"\` it keeps working as an alias for now, and goes
    away in the next major.

## 4.59.0

### Minor Changes

- 2ab1962: - Upgrade \`@autoguru/icons\` to \`2.1.0\`
  - Full Phosphor 2.1 regular-weight set + AutoGuru's custom icons: **1,576
    icons (up from 203)**.

## 4.58.0

### Minor Changes

- 6292cc0: Add \`SplitButton\`: a button that pairs a primary action with a
  dropdown menu of related secondary actions. The left segment triggers the
  primary action while the chevron on the right opens a menu of \`DropDownOption\`
  children. Both segments share a single \`variant\`/\`size\`.

  It composes existing primitives (\`Button\`, \`Flyout\`, \`DropDownOptionsList\`,
  \`DropDownOption\`) and follows the WAI-ARIA split button pattern: two
  independent buttons in a \`role="group"\`, with the trigger exposing
  \`aria-haspopup\`/\`aria-expanded\` and Escape-to-close.

  \`Button\` was also extended to accept and forward \`onKeyDown\` and the
  \`aria-controls\`/\`aria-expanded\`/\`aria-haspopup\` attributes, which menu and
  disclosure patterns require. This is additive and backwards compatible.

- 86cd7cf: Upgrade \`@autoguru/icons\` to \`2.0.1\` (Phosphor-style redesign) and
  bump the peer dependency floor to \`>=2.0.0\`.

  \`@autoguru/icons@2.0.x\` renames/removes a number of icons, so every internal
  usage in the library was migrated to the new names (e.g. \`Chevron*\` →
  \`Caret*\`, \`Close\`/\`WindowClose\` → \`X\`, \`Magnify\` → \`MagnifyingGlass\`, \`Email\`
  → \`Envelope\`, \`Settings\` → \`Gear\`, \`Sort\` → \`ArrowsDownUp\`, \`StoreOutline\` →
  \`Storefront\`, \`TrashCanOutline\` → \`Trash\`, \`Alert\` → \`Warning\`). No public
  component API changed.

  The \`Foundation/Icon Set\` story was also rebuilt with a live name search and
  icons grouped into the design-system categories from the DS 2026 Figma.

  > Note: consumers still on \`@autoguru/icons\` 1.x must upgrade to 2.0.1.
  > Reviewers may wish to release this as a major bump if that peer-dependency
  > change is treated as breaking for downstream apps.

## 4.57.3

### Patch Changes

- e04aa2e: Ensure CSS layer order declaration is emitted in each component's CSS
  output to prevent cascade ordering issues with bundler chunking

## 4.57.2

### Patch Changes

- 9237d9b: Import \`I18nProvider\` from the \`react-aria\` umbrella instead of the
  granular \`@react-aria/i18n\` package in \`OverdriveProvider\`.

  \`react-aria\` 3.46+ no longer pulls in \`@react-aria/i18n\` as a transitive
  dependency, so consumers on those versions had nothing to resolve the granular
  import to. Builds using Rolldown/Vite failed with
  \`failed to resolve import "@react-aria/i18n"\`, and setups that resolved a
  stale copy ended up with a duplicate \`react-aria\` instance, which surfaced as
  a runtime \`Cannot read properties of undefined (reading 'useMemo')\` crash on
  mount. Importing from the \`react-aria\` peer dependency we already declare
  keeps everything on a single instance.

## 4.57.1

### Patch Changes

- 8444ff6: Mark the \`hooks/\` subtree as side-effectful so bundlers evaluate it
  eagerly instead of deferring module init.

  Why: Rolldown (the bundler under Vite 8) applies a deferred-init pattern to
  modules it considers side-effect-free. When a hook file is split into its own
  chunk and a consumer imports the hook function without also triggering the
  chunk's init wrapper, internal references (e.g. \`React.useMemo\` inside
  \`useResponsiveValue\`) resolve to \`undefined\` at call time and throw
  \`Cannot read properties of undefined (reading 'useMemo')\`. Adding the hooks
  paths to \`sideEffects\` forces eager evaluation and sidesteps the chunk-linking
  bug. CSS- and theme-side-effect entries are unchanged; tree-shaking of
  components and utils is not affected.

## 4.57.0

### Minor Changes

- f74c91b: Update TextLink and other link-coloured tokens from blue to green to
  match the AutoGuru brand. The \`interactive.link\` (modern), \`foreground.link\`
  (legacy), and \`typography.colour.link\` tokens now resolve to
  \`colourMap.green['600']\`; \`interactive.linkVisited\` resolves to
  \`colourMap.green['700']\`.

  This is a visual change that affects every consumer using \`TextLink\` or any
  text styled with \`colour="link"\` / the \`info\`-derived link tokens. Components
  that intentionally need the old blue link colour can opt out by overriding the
  \`colour\` prop or applying a local style.

## 4.56.0

### Minor Changes

- 61bc88b: Expose per-component default-export companion entries via the package
  \`exports\` map. Consumers can now
  \`import('@autoguru/overdrive/components/X/default')\` (or
  \`import Component from '@autoguru/overdrive/components/X/default'\`) and
  receive the named component as the module's default export.

  This unlocks reliable code splitting under \`React.lazy()\` for downstream apps.
  The previous
  \`import('@autoguru/overdrive/components/X').then(m => ({ default: m.X }))\`
  pattern is fragile under Rollup's named-export tracking through dynamic-import
  namespaces — combined with the \`sideEffects\` allow-list and the
  \`/*#__PURE__*/\`-annotated \`forwardRef\` calls in component sources, Rollup can
  tree-shake the implementation file out of the lazy chunk, leaving callers with
  \`default: undefined\` at runtime. Importing the existing \`default.js\` companion
  via \`/components/X/default\` gives Rollup a direct default-export reference to
  track, eliminating that failure mode.

  The change is purely additive — no existing import paths or behaviours change,
  and no component file's \`sideEffects\` status is altered.

## 4.55.0

### Minor Changes

- 43b430a: Add DataTable component for responsive data tables

  Introduces a \`DataTable\` wrapper component that composes the existing \`Table\`
  inside a horizontally scrollable region. When table content exceeds the
  container width, a styled horizontal scrollbar appears and keyboard users can
  scroll via arrow keys (\`role="region"\` with \`tabIndex={0}\`).

  **New component:**
  - \`DataTable\` — accepts all \`Table\` props plus \`minWidth\` (CSS value to set
    the minimum readable width before scroll activates) and \`aria-label\` for the
    scrollable region.

  **TableRow entrance animation:**
  - Added \`staggerIndex?: number\` prop to \`TableRow\`. Pass the row index (e.g.
    \`staggerIndex={i}\` inside a \`.map()\`) to opt a row into a staggered
    slide-up-and-fade entrance animation. Omit to disable.

  **TableHeadCell accessibility fixes:**
  - Removed \`tabIndex={-1}\` from the sort button so keyboard users can reach
    sort controls via Tab.
  - Removed redundant \`VisuallyHidden\` span that duplicated the \`aria-sort\`
    attribute announcement.
  - Widened \`children\` type from \`string | null\` to \`ReactNode\` to support
    richer header content.

  **Stories:** Standard, WithSorting (mixed sortable/non-sortable columns),
  LargeDataset (25 rows with sticky header), SmallContainer (320px width
  demonstrating horizontal scroll), ComplexCells (fleet-style composition with
  icons, badges, and stacked text), and Animated (staggered row entrance demo).

  **ScrollPane refresh:** Overlay-style scrollbar — transparent track, pill
  thumb, Firefox support via \`scrollbar-width\` / \`scrollbar-color\`. The
  \`rounded\` prop is deprecated (no-op, scheduled for removal in the next major)
  since the thumb is now pill-rounded by default.

  **Table semantic fix:** \`Table\`, \`TableRowGroup\`, \`TableRow\`, and \`TableCell\`
  now render native \`<table>\` / \`<tbody>\` / \`<tr>\` / \`<td>\` elements (instead of
  \`<div>\` with ARIA roles) to eliminate a React DOM nesting warning when
  \`<TableHeadCell>\` rendered a \`<th>\` inside a non-\`<tr>\` ancestor. CSS Grid
  layout is preserved via \`display: grid\` on \`<table>\` and \`display: contents\`
  on \`<tbody>\` / \`<tr>\`. ARIA roles retained for the ARIA grid pattern. This
  introduces TypeScript-level API changes for the forwarded ref types: \`Table\`
  now forwards to \`HTMLTableElement\` (was \`HTMLDivElement\`), \`TableRowGroup\` to
  \`HTMLTableSectionElement\`, \`TableRow\` to \`HTMLTableRowElement\`, and
  \`TableCell\` to \`HTMLTableCellElement\`. \`TableRow\`'s \`onClick\` handler is
  correspondingly typed as \`MouseEventHandler<HTMLTableRowElement>\`. Runtime
  behaviour and visual output are unchanged.

  **Dependency alignment (not breaking for consumers):** Bumped
  \`@internationalized/date\` (\`3.10.0\` → \`3.12.1\`) and \`react-stately\` (\`3.42.0\`
  → \`3.46.0\`) to match the versions nested inside \`@react-aria/calendar\` and
  \`@react-aria/datepicker\`. The previous skew caused two separately-hoisted
  copies of these packages, which produced distinct TypeScript identities for
  \`DateValue\` and surfaced as 18 TS errors and 6 \`DateInput\` test failures on
  \`main\`. Required to unblock the build; no runtime behaviour changes in the
  date components. The \`@autoguru/icons\` bump (\`1.8.16\` → \`1.8.22\`) brings in
  the new \`SortIcon\` used by \`TableHeadCell\`.

## 4.54.1

### Patch Changes

- dcf5ee5: Fix DateInput, Calendar, and DateTimeField showing US date format
  (MM/DD/YYYY) instead of locale-appropriate format. OverdriveProvider now wraps
  children with React Aria's I18nProvider, auto-detecting locale from i18next or
  accepting an explicit \`locale\` prop.

## 4.54.0

### Minor Changes

- e7cfd68: Add \`density\` prop to MarkdownRenderer for compact widget contexts

  Introduces a \`density\` prop (\`'comfortable' | 'compact'\`) to the
  MarkdownRenderer component. When set to \`'compact'\`, typography is flattened
  (headings become bold body-sized text) and spacing is tightened, reducing
  vertical space by ~40-50%. This is optimised for constrained contexts such as
  AI summary panels and sidebar widgets where the default page-level typography
  is too dominant.

  All sub-components (headings, paragraphs, lists, code blocks, blockquotes,
  tables, horizontal rules) respond to the density context. Semantic HTML is
  fully preserved — headings remain \`<h1>\`–\`<h6>\` regardless of density.

## 4.53.1

### Patch Changes

- b8215bd: fix(exports): add missing subpath exports and types condition for
  tsgo compatibility
  - Add \`EAlignment\` re-export from \`Positioner\` index (alongside existing
    \`EPositionerAlignment\`)
  - Add \`useRadioContext\` export from \`Radio\` index
  - Add \`BadgeProps\` type export from \`Badge\` index
  - Add \`SprinklesColumnWidth\` type export from \`Columns\` index
  - Add \`ProviderProps\` type export from \`OverdriveProvider\` index
  - Create public \`HintText\` component re-export (previously only available via
    private path)
  - Add \`./themes\` and \`./utils\` barrel exports to package.json exports field
  - Add explicit \`./themes/base\`, \`./themes/flat_red\`, \`./themes/neutral\`
    directory exports
  - Add \`./package.json\` self-reference export for tooling compatibility
  - Add \`types\` condition to \`./dist/*\` catch-all for strict TypeScript
    resolvers (tsgo)

## 4.53.0

### Minor Changes

- e9e82a0: Add exports field and convert all barrel re-exports to explicit named
  exports for tree-shaking support. Remove redundant strict-mode Babel plugin
  from ESM output.

## 4.52.2

### Patch Changes

- 216c988: Fix circular dependency between ToggleButtons.css.ts and
  ToggleButtons.tsx that caused a Rolldown TDZ error in Vite 8

## 4.52.1

### Patch Changes

- 7234241: Remove excessive top/bottom margins on first/last children inside
  MarkdownRenderer

  The MarkdownHeading component applies \`mt="5"\` to all headings, which creates
  unwanted spacing when a heading is the first element rendered. This adds
  \`globalStyle\` rules to the MarkdownRenderer root to strip \`margin-top\` from
  the first child and \`margin-bottom\` from the last child, ensuring the
  component sits flush within its container.

## 4.52.0

### Minor Changes

- 47e2998: Add MarkdownRenderer component for rendering GitHub Flavored Markdown
  using Overdrive design tokens

## 4.51.0

### Minor Changes

- 1eb0386: **DropDown**: Enhanced component with controlled/uncontrolled state
  support
  - Added \`onOpenChange\` prop for controlled state management
  - Improved state handling with proper controlled/uncontrolled mode detection
  - Expanded test coverage for both controlled and uncontrolled modes
  - Updated Storybook stories with new controlled state examples

## 4.50.0

### Minor Changes

- cf9fa4b: **DateTimeField** beta: New component available for vertically
  stacked date and time selection.

### Patch Changes

- cf9fa4b: **Removed**: BookingDateTime beta component as it is unused.
  Preferred to combine Calendar with OptionGrid directly.

## 4.49.0

### Minor Changes

- 7b91ecc: **ToggleButtons**: New component available for creating simple toggle
  button groups, supporting text and/or icons

## 4.48.0

### Minor Changes

- 0a0bd05: **DateInput**: improved date input field with segmented field and
  uses updated DatePicker calendar

## 4.47.4

### Patch Changes

- 2ad5940: **Columns**: fixes certain style props not being applied

## 4.47.3

### Patch Changes

- 6668121: **DatePicker**: add missing \`min\`/\`max\` props

## 4.47.2

### Patch Changes

- 0b3470f: **DatePicker**: fix calendar options handling, more consistent states
  and interactions

## 4.47.1

### Patch Changes

- 5cd9c4e: **DatePicker** and **Calendar**: consistent \`defaultValue\` and
  \`value\` props for controlled/uncontrolled use
- 49935b9: **Slider** beta: support flexible label

## 4.47.0

### Minor Changes

- a4faa92: DatePicker component uplift, introducing Calendar and Popover
  components
  - **Calendar**: New component available as standalone localisable calendar
  - **Popover**: New component available for creating flyout menus
  - **DatePicker**: Updated to use Calendar with Popover for a more accessible
    and consistent experience

- f530aba: **Slider**: new component beta

## 4.46.0

### Minor Changes

- 3f5eedf: **OptionGrid**: style for disabled option items and loading state,
  OptionGrid is no longer in \`beta\`
- 3073325: Improves components: **DateTimePicker**, **OptionGrid**,
  **OptionList**, **SearchBar** styles have been refactored

## 4.45.2

### Patch Changes

- 659e22e: **Tabs**: Adds keyboard handling

## 4.45.1

### Patch Changes

- 8c6c6af: Switch: hover state style precedence fixed

## 4.45.0

### Minor Changes

- fa1f6fa: **EditableText:** made the width more reliable in edit mode

  **FlexInline/inline** adds \`height\` prop, **FlexStack/stack** adds \`width\` and
  \`minWidth\` props

  **NumberBubble:** simplified props to background and text colour

  Most components refactored onto \`inline\`/\`stack\` style functions or \`useBox\`
  internally to reduce component nesting depth. The updated components include:
  - Button,
  - Text
  - Icon
  - Inline
  - Stack
  - Columns

## 4.44.10

### Patch Changes

- 4590663: **Stack**: fix for className value render

## 4.44.9

### Patch Changes

- a0c0b3d: **Icon**: handles null and undefined icon prop edgecase

## 4.44.8

### Patch Changes

- 87eeac6: Responsive style props for text size are enabled in Text and Heading
  components.

## 4.44.7

### Patch Changes

- f950fa1: The new Flex components and associated utils are now correctly
  exported
- da11b7f: Tabs: \`minimal\` appearance setting

## 4.44.6

### Patch Changes

- ae1c150: **Stack:** spacing with dividers calculated to match original
  implementation

## 4.44.5

### Patch Changes

- 2f7b9d0: **FlexInline and FlexStack:** correct handling of element attributes

## 4.44.4

### Patch Changes

(2bc6cce)

- **Fix:** missing \`useBoxStyles\` alias export
- **NumberBubble:** improved text centering

## 4.44.3

### Patch Changes

(147aeb0)

- **EditableText:** fixes incorrect width during edit mode from v4.44.2

**Flex Layout**

- Introduces FlexStack and FlexInline layout components with enhanced responsive
  capabilities, underpinned by className style functions \`inline\` and \`stack\`

**useBox available**

- \`useBox\` returns the component tag as well as the processed and filtered props
- \`UseBoxProps\`

## 4.44.2

### Minor Changes

(8abb8a5)

- All remaining component 'is' props replaced by 'as'
- **Inline, Stack and Anchor:** refactored to use flexbox layout
- **Text and Heading:** uses refactored typography and \`textStyles\` functions
  with more unified prop handling and balanced text wrap
- **OrderedList:** fixed HTML structure

## ~~4.44.1~~

_Version deprecated_ Use 4.44.2 and above.

## ~~4.44.0~~

_Version deprecated_. Use 4.44.2 and above. This minor was based on **4.43.1-5**
(now deprecated) for \`.0\` and \`.1\`.

## 4.43.10

### Patch Changes

(01f9aaf)

- Tooltip: reverts the default behaviour to expect a React component child based
  on actual consumer usage it very prevalant. The new \`wrapper\` props on the
  Tooltip will render a wrapper for simpler non-interactive children.
- Button: additional native events handled (onFocus, onBlur, onMouseEnter,
  onMouseLeave)
- Anchor: fixes missing focus-visible outline

## 4.43.9

### Patch Changes

- 1c28b39: Fix: corrects \`useBoxStyles\` logic to expected behaviour

## 4.43.8

### Patch Changes

(ddf9976)

- The \`is\` prop has been removed from Box, Inline, Stack, Columns, Column,
  DropDownOption, LoadingBox and VisuallyHidden

- Text: the props \`fontWeight\`, \`textTransform\` and \`textWrap\` are simplified to
  \`weight\`, \`transform\` and \`wrap\`. Text now supports margin + padding style
  props

- The \`testId\` prop is more consistently rendered and tested for as
  \`data-testid\` attribute

The \`useBoxStyles\` and \`useTextStyles\` are now implemented by vanilla-extract
sprinkles:

- Instead of \`useBoxStyles\` consider importing \`elementStyles\` (aliased to
  \`useBoxStyles\` during transition)
- Instead of \`useTextStyles\` consider importing \`textStyles\` (aliased to
  \`useTextStyles\`) or \`typography\`

#### Updated style functions and types

Granular utilities for adding styles directly to an HTML element

- \`elementStyles\` is the full set of combined element reset styles, style props
  from vanilla-extract, and related logic processing for the \`<Box>\` primitive.
  Example use: \`elementStyles({ as: 'div', padding: '2', borderTopWidth: '1' })\`
- \`textStyles\` combines element reset styles and a select subset of style props
  for typography use including headings. Example use:
  \`textStyles({ as: 'label', size: '5', weight: 'semibold', px: '2' })\`
- \`typography\` unpins \`textStyles\` and can be used directly if element resets
  are not requred
- \`resetStyles\` provides baseline reset styles for an HTML element. Example use:
  \`resetStyles('button')\`

**Types**

- \`ElementStylesProps\`
- \`TextStylesProps\`
- \`StyleProps\` is all allowed style props from vanilla-extract
- \`LegacyStyleProps\` for style props with \`colour\` spelling
- \`LegacyTextColours\`

## 4.43.7

### Patch Changes

- b3100f9: Standard Modal header alignment fixed
- 5d80612: Tooltip: Allow multiple children without manual Box wrapping. Fixes
  issue [#1110](https://github.com/autoguru-au/overdrive/issues/1110)

## 4.43.6

### Patch Changes

(4c44e06)

- Technical uplift changes to the Box, Text and related components were manually
  reverted to try and resolve instability with some instances of forms in
  consumption.

- Classic Box has been simplified with style helper functions and exports
  \`BoxProps\`.
- All \`forwardRef\`s reinstated in components
- Style helper functions available \`elementResetStyles\` and \`elementStyles\`,
  where html tag css resets and vanilla-extract sprinkles are combined to
  replace \`useBoxStyles\` (now deprecated)
- New Box and useBox remains available in \`components/Box/newBox/\` during
  mitigation but should be considered unstable

#### Style props

- New colour tokens are mapped to props with \`color\` spelling, existing
  colours/intentional colours are still available with the \`colour\` spelling in
  props for backwards compatibility
- Values are in transition to camel case (e.g. \`space-between\` instead of
  \`spaceBetween\`) to align with CSS
- Border property props where the side Top/Bottom/Left/Right was placed last are
  now in transistion to be aligned with the CSS naming order (e.g.
  \`borderLeftColor\` instead of \`borderColorLeft\`)
- Abbrevitaion aliases are available for margin and padding i.e. \`px\`, \`mt\`

## ~~4.43.5~~

_Version deprecated_

## ~~4.43.4~~

_Version deprecated_

## ~~4.43.3~~

_Version deprecated_

## ~~4.43.2~~

_Version deprecated_

### Patch Changes

- 8731541: Default exports have been removed from components. Imports requiring
  a default export should now point to \`.../[component]/default\`.

## ~~4.43.1~~

_Version deprecated_

### Patch Changes

- dd217b7: Fixes an issue with the polymorphic Button component when JSX is
  passed with the \`as\` prop

## ~~4.43.0~~

_Version deprecated_

### Minor Changes

- 42695b0: **See 4.43.6 release notes**. Component changes were manually
  reverted due to consuming compatibility issues

  ##### CSS layers introduced
  - \`@reset\` contains base resets
  - \`@utility\` contains the spinkles utility classes

## 4.42.0

### Minor Changes

- d32fe98: Expands theme contract to include new 'color' tokens (work in
  progress), without removing existing. Both are documented in Storybook.

  **Breaking change** type of the theme tokens object \`Tokens\` has been renamed
  to \`ThemeTokens\` for clarity.

  Replaces local (namespaced) css variables with un-namespaced vars in all
  themes. Theme tokens are now assigned to a css layer. And vanilla-extract
  tokens can be imported as \`overdriveTokens\` but using \`themeContractVars\` will
  continue to work.

## 4.41.0

### Minor Changes

- 9137068: **Breaking change** for \`<OverdriveProvider>\` and other providers.
  \`<OverdriveProvider>\` now contains all Overdrive theme options with optimised
  state management. Both \`<ThemeProvider>\` context as well as
  \`<ThemeOverrideProvider>\` values have been incorporated. Applications do not
  need to be wrapped separate providers.

  New peer dependency
  - Added dependency \`es-toolkit\`

  Provider Consolidation
  - \`ThemeProvider\` and \`ThemeOverrideProvider\` have been replaced by a fallback
    provider to show deprecation warnings
  - All theming functionality is now handled through \`OverdriveProvider\`
    including a combined component API

  OverdriveProvider updates
  - \`theme\` prop is now optional
  - Colour overrides are passed as an object \`colorOverrides\` instead of
    individual props as in previous provider
  - Some of the on-page behaviour of \`ThemeOverrideDebugger\` has been disabled

  Data attribute and CSS Variables
  - Theme application is now available using data attribute \`data-od-theme=base\`
  - OD tokens are exposed globally in CSS variables

  Reset updates
  - Added \`container\` styles into resets
  - Updated CSS reset

### Patch Changes

- 038b7c9: Keep peer dependency for \`@autoguru/icons\` in sync

## 4.40.2

### Patch Changes

- 2023913: Enable v5 of
  [\`react-keyed-flatten-children\`](https://github.com/grrowl/react-keyed-flatten-children)
  in peer dependencies

## 4.40.1

### Patch Changes

- f2cfe56: Improves prop types of OverdriveProvider and ThemeProvider
- 25da64a: Text: now supports \`as="label"\` for use with input fields

## 4.40.0

### Minor Changes

- 069e6ea: This release updates the visual appearance of the following
  components: Button, Checkbox, Radio, Switch, TextInput, NumberInput,
  DateInput, ColourInput, AutoSuggest, Select, Tabs and Table. A consistent
  keyboard focus outline has also been applied except for input fields.
  Accessibility issues fixed relating to labelling on Button and aria attributes
  on Checkbox, Radio and Tabs.

  Border radius tokens have been updated to named-sizes. The new values are \`sm\`
  \`md\` \`lg\` \`xl\` \`2xl\`. Radius \`1\` remains for backwards compatbility.

  Input fields: TextInput, NumberInput, DateInput, Select, and AutoSuggest now
  have \`large\` size via the shared InputBase.

  Tabs: A new \`appearance\` prop has been added to configure a Pill
  look-and-feel.

  Button: Addition of size \`xsmall\`.

  Checkbox: Added support for an indeterminate state.

## 4.39.2

### Patch Changes

- 4e288e4: Badge: fix for block display.
- fa47d39: Fix for Icon rendering as \`div\` by default, defaults to \`span\`
  instead.
- c2ad0d3: Peer dependencies up to date.

## 4.39.1

### Patch Changes

- 0cd80c6: Adjustments to the way sprinkles have been used to heavily reduce CSS
  output. This mainly affects components in beta.

## 4.39.0

### Minor Changes

- 17db201: The Badge component displays bolder text at the \`small\` size.

  Intent foreground colour for success intent has been changed for consistency
  and to improve readability.

## 4.38.0

### Minor Changes

- 45097a0: Introduces DateTimePicker (beta) to help users book a service
  drop-off time. May be extended for additional use cases.

### Patch Changes

- 84b8ed1: Stack, BulletList and OrderList components now use preferred \`as\`
  prop.

## 4.37.1

### Patch Changes

- 2722320: Reverts use of the \`globalThis\` to \`window\`

## 4.37.0

### Minor Changes

- e6cfa22: React v18 or higher required in peer dependencies
- 72019bd: Introduced Search Bar component beta

### Patch Changes

- 0092bd6: Improves Icon accessibility, no longer renders an \`<i>\` tag

## 4.36.0

### Minor Changes

- 8739e4f: **Enhancements**
  - \`as\` prop added to Box, with existing \`is\` prop as alias to ensure
    non-breaking.
  - \`VisuallyHidden\` component has been simplified.
  - More sprinkles defined such as typography, responsive breakpoints and
    interaction conditions and properties.
  - \`odStyle\` is now the function name for using sprinkles.

- 8739e4f: **New components**
  - Option List (beta) to display a grouped set of optional items that are
    checkbox form controls.
  - Option Grid (beta) to group selectable tiles that support per-item icons, it
    is a custom ARIA listbox instance and is not a native form control.

## 4.35.2

### Patch Changes

- e337c6e: Unwanted post install package patching is removed

## 4.35.1

### Patch Changes

- 59f2bb5: Added id and testId props to Text component. Added testId props to
  Heading component.

## 4.35.0

### Minor Changes

- d580acb: ESlint refactor after dependency upgrades to latest \`octane\` config

## 4.34.0

### Minor Changes

- 4c8dc149: Reduce padding in prefix input incon when the input measures 150px
  or less

## 4.33.1

### Patch Changes

- b6dad903: Fixes Switch component prop type

## 4.33.0

### Minor Changes

- 78ded1ce: Enhances the looks and behaviours of Switch component
- 77867368: Upgrades css type and vanilla extract

## 4.32.0

### Minor Changes

- 2ab648e9: Updates neutral theme

## 4.31.0

### Minor Changes

- c4d3c69a: small size added to badge

## 4.30.0

### Minor Changes

- 90567a0d: Cap all OD inputs with default max values

## 4.29.0

### Minor Changes

- 9d2cc57b: SimpleImage component gets error fallback option

## 4.28.1

### Patch Changes

- 5e6c7e43: Icon: Not throwing when passed null icons

## 4.28.0

### Minor Changes

- fb3e74d2: Adds grid display to box pros

## 4.27.0

### Minor Changes

- 27bed9f6: FillHeightBox gets optional maxHeight prop

## 4.26.5

### Patch Changes

- d2fe2618: Exports hooks from the package root
- b9b2e921: Fixed EditableTest change propagation

## 4.26.4

### Patch Changes

- fe6193bd: Fixes EditableText not sizing correctly for type number

## 4.26.3

### Patch Changes

- 8b0eedaa: EditableText gets internal state management while is in edit mode

## 4.26.2

### Patch Changes

- 987d3e4c: Improves input placeholder width calculation in floating mode

## 4.26.1

### Patch Changes

- 9c36d27f: Fixed DropDown prop types

## 4.26.0

### Minor Changes

- 993e5740: Adds disabled prop to DropDown options

## 4.25.2

### Patch Changes

- 9567e4ab: DropDown options get default display flex

## 4.25.1

### Patch Changes

- 8c7dfb5a: changes dropdown options to be passed in as children

## 4.25.0

### Minor Changes

- c66817db: Added new DropDown button component

## 4.24.1

### Patch Changes

- 9542838b: NumberInput gets to be cleared when upstream enforeces values
- 7740c43f: EditableText passes tab index to wrapper container

## 4.24.0

### Minor Changes

- 02eccde4: Modal: Gets a disableBackdropClick prop

## 4.23.6

### Patch Changes

- 69959cce: EditableText exposes an onModeChange callback

## 4.23.5

### Patch Changes

- d7148e52: EditableText passes incoming focus and blue events to wrapper box

## 4.23.4

### Patch Changes

- 30167cb7: Fixes EditableText live size change

## 4.23.3

### Patch Changes

- 9bfab26f: feat: Fixes EditableText size

## 4.23.2

### Patch Changes

- 5e7528ca: EditableText: Gets better input widht predection

## 4.23.1

### Patch Changes

- 9c7a28f4: Rexports EditableText component

## 4.23.0

### Minor Changes

- 90212565: Adds EditableText component

## 4.22.0

### Minor Changes

- b82f034c: Inputs: Can set a background colour

## 4.21.0

### Minor Changes

- e9273f8b: Sticky Box: Gets a noPopShadow option

## 4.20.0

### Minor Changes

- ec829f85: Tooltip: Accepts open state as a prop

## 4.19.0

### Minor Changes

- de82bb12: ksjdfchsdjhfgshdj

### Patch Changes

- de82bb12: Tooltip: No longer shows empty tooltips

## 4.18.0

### Minor Changes

- f1b7f299: Increases large breakpoint threshold

## 4.17.4

### Patch Changes

- 44aa5baa: Image: Fixed images component passing unsupported imageWidth prop to
  SimpleImage

## 4.17.3

### Patch Changes

- fec53656: Select Input: Get heights aligned with other inputs AutoSuggest
  Input: Get heights aligned with other inputs

## 4.17.2

### Patch Changes

- 62974729: Browserlist upgrade

## 4.17.1

### Patch Changes

- 3e83d21b: DatePicker: Size prop made optional

## 4.17.0

### Minor Changes

- 7deb2f96: DatePicker: Gets valueLabel prop

## 4.16.0

### Minor Changes

- 331bc041: Adds IntentStripe component

## 4.15.3

### Patch Changes

- cc303b97: Base theme: Updated background neutral colour

## 4.15.2

### Patch Changes

- 98283fb6: useWindowHeightFill: Fixes mutation observer

## 4.15.1

### Patch Changes

- 8da1b1d: useWindowHeightFill: Listens to dom changes

## 4.15.0

### Minor Changes

- 8b5f44c: NEW: useWindowHeightFill hook NEW: FillHeightBox component NEW:
  StickyBox component NEW: ScrollPane component

## 4.14.7

### Patch Changes

- 7366dee: TabPanes: Gets padding options

## 4.14.6

### Patch Changes

- c8f6330: New theme token utils to read theme token values

## 4.14.5

### Patch Changes

- 0759213: Anchor: Gets all a tag attributes TexLink: Gets all a tag attributes
  Switch: Gets all button tag attributes

## 4.14.4

### Patch Changes

- 012f424: TextLink: Improved iconed version layout

## 4.14.3

### Patch Changes

- 0ab5287: DividerLine: Accepts all box background colours

## 4.14.2

### Patch Changes

- 5ac16e9: Button and Inputs: Fixes translateZ causing Safari overlay issues

## 4.14.1

### Patch Changes

- 32e0f3b: HorizontalAutoScroller gets swipe controls

## 4.14.0

### Minor Changes

- cd28d20: Added HorizontalAutoScroller

## 4.13.1

### Patch Changes

- 85c36c2: Storybook: Fixed fynamic theme colours

## 4.13.0

### Minor Changes

- 90ac84e: Adds SliderProgress component

## 4.12.4

### Patch Changes

- 7c152a0: useResponsiveValue: Gets serverside fallback value

## 4.12.3

### Patch Changes

- dc1fdd7: Improved dynamic theming

## 4.12.2

### Patch Changes

- ba357a8: ThemeOveeriders: React to upstream updates
- ba357a8: Section: Passes ref over to dom

## 4.12.1

### Patch Changes

- 9474d14: Theme override no longer has primary colours as mandatory

## 4.12.0

### Minor Changes

- af5294c: OverdriveProvider no longer sets document body background and text
  colours

## 4.11.5

### Patch Changes

- b229c76: Addds optional modal mount point to OverdrivePorvider

## 4.11.4

### Patch Changes

- d7a7217: Upgrades vanilla extract
- 297c191: Storybook upgrade
- f724850: Removes Playroom
- a60454d: Chromatic upgrade

## 4.11.3

### Patch Changes

- e945fca: Simplifies colour styles

## 4.11.2

### Patch Changes

- 4759925: Fixes ts type generation

## 4.11.1

### Patch Changes

- 85927e4: Themes: New neutral theme added Box: Get intent background-color and
  color styles
- 1eb1e3c: Box: Gets a responsive order prop

## 4.11.0

### Minor Changes

- 36c9ce7: Dynamic theme provider

## 4.10.2

### Patch Changes

- 40ace81: Box: Gets intent border colours

## 4.10.1

### Patch Changes

- f759554: DividerLine fixes size type

## 4.10.0

### Minor Changes

- 57d49d4: Added DividerLine component

## 4.9.9

### Patch Changes

- 7cd947b: Box: Get's 'none' width option

## 4.9.8

### Patch Changes

- 85a20a3: Stack: Gets alignItems option for it's children

## 4.9.7

### Patch Changes

- 9a6f63f: AutoSuggest: Drops borderMerge and attach in fullscreen mode

## 4.9.6

### Patch Changes

- 6672673: Inputs: Get borderMerge option

## 4.9.5

### Patch Changes

- 4777231: Inputs: Get attach option

## 4.9.4

### Patch Changes

- 3e22cb6: Stepper: Fixes incorrect decmials when stepping up or down

## 4.9.3

### Patch Changes

- 3fa19c5: Adds new colour helpers

## 4.9.2

### Patch Changes

- 42d834f: OverdriveProvider applies theme calss changes

## 4.9.1

### Patch Changes

- dac970c: Theming contracts added
- 8ee8087: ColourInput: Fixed and improved stories

## 4.9.0

### Minor Changes

- 1c2062c: ColourInput component added

## 4.8.1

### Patch Changes

- 19418b5: Autosuggest: No longer looses window scroll position when opened in
  fullscreen mode
- 0ceb2f9: Disabled elements got tabindex of -1

## 4.8.0

### Minor Changes

- fbf72cb: Switch: No longer maintains an internal state
- d68e1dd: Button: Prevents double clicking as a default behaviour

## 4.7.3

### Patch Changes

- bd4ed83: Autosuggest: Fixes mobile input loosing focue on search

## 4.7.2

### Patch Changes

- 2e7f672: AutoSuggest: Automatically closes mobile modal with value changes

## 4.7.1

### Patch Changes

- a8084f6: Switch: Gets more visible focused state

## 4.7.0

### Minor Changes

- 74694e1: Stepper: Looses internally managed state

## 4.6.0

### Minor Changes

- 7b931f7: Adds TextBubble Component

## 4.5.3

### Patch Changes

- 91fb315: Components: Get default exports

## 4.5.2

### Patch Changes

- ed0d129: Toast: No longer blocks page elements at the same page height

## 4.5.1

### Patch Changes

- 2a307c5: DatePicker: Gets loading state

## 4.5.0

### Minor Changes

- 5230bcb: DatePicker component added

## 4.4.5

### Patch Changes

- b1ef7eb: Tab coponent: Allows complex children

## 4.4.4

### Patch Changes

- 466098d: MinimalModal: Gets content vertical alignment options

## 4.4.3

### Patch Changes

- a3941d6: Autosuggest: Fixes clear button layout shift for small size

## 4.4.2

### Patch Changes

- 7a49fcb: Small inputs: Get font size 2

## 4.4.1

### Patch Changes

- 848878d: Small inputs: Get defined line heights

## 4.4.0

### Minor Changes

- 4236309: Input components: Get a small size variant

### Patch Changes

- 4236309: TextArea: Fixed scrolled text overlapping with shifted placeholder

## 4.3.6

### Patch Changes

- 200e67e: Inline: Gets width prop

## 4.3.5

### Patch Changes

- 5300772: Fixed type definitions

## 4.3.4

### Patch Changes

- 86f955b: Dependency upgrades

## 4.3.3

### Patch Changes

- 33c6c71: Inputs: Get theme standard line height
- 28252fb: NumberInput: Fixes paasive events being prevented

## 4.3.2

### Patch Changes

- 5930dd5: NumberBubble: Suppoertsa larger numbers

## 4.3.1

### Patch Changes

- 3b81bdc: Button: Fixes warning and information text colours

## 4.3.0

### Minor Changes

- ff5cd80: Button: Gets new colour variants

## 4.2.1

### Patch Changes

- 5d20ae8: NumberBuble: Fixed wrong sizing for the value of 10

## 4.2.0

### Minor Changes

- b6959f7: NumberBubble component intoduced

## 4.1.18

### Patch Changes

- 5e2efa2: Checkbox: Removes extra right padding when it has no label Radio:
  Removes extra right padding when it has no label

## 4.1.17

### Patch Changes

- 5fc3db9: Radio: Can have empty children Checkbox: Can have empty children

## 4.1.16

### Patch Changes

- 11d9730: Button: Gets new intent border colours for border colour

## 4.1.15

### Patch Changes

- 5293616: NumberInput: Changed event lister to passive TabList: Changed event
  lister to passive useMedia: Changed event lister to passive

## 4.1.14

### Patch Changes

- 14ee239: Tooltip: Gets test size option

## 4.1.13

### Patch Changes

- 7dbf75b: Tooltip: Gets auto closing timeout option

## 4.1.12

### Patch Changes

- 834f5bd: Button: Keep its layout unchanged in loading mode

## 4.1.11

### Patch Changes

- 5448c8a: base theme: Link colour updated to blue 500 TextLink: get link colour

## 4.1.10

### Patch Changes

- e1f5773: Heading: Gets wordBreak prop

## 4.1.9

### Patch Changes

- e1dc659: Text: Gets word-break option Meta: Gets word-break option

## 4.1.8

### Patch Changes

- e67fd78: Image: Updated prop types

## 4.1.7

### Patch Changes

- f5843b0: Image component: Gets exported from root

## 4.1.6

### Patch Changes

- 13acf79: AutoSuggest: Calls onEnter with current value

## 4.1.5

### Patch Changes

- 6ae288e: AutoSuggest: Type fixes

## 4.1.4

### Patch Changes

- Overdrive: Fixed input ref type

## 4.1.3

### Patch Changes

- 9884f4c: Autosuggest: Closes results when enter key is pressed

## 4.1.2

### Patch Changes

- e825a3d: useResponsiveValue Accepts any generic type

## 4.1.1

### Patch Changes

- 4bae7d0: AutoSuggest accepts an 'onEnter' event callback

## 4.1.0

### Minor Changes

- af65bd3: New responsive Image component

## 4.0.4

### Patch Changes

- 1ac5083: Adds babel preset env

## 4.0.3

### Patch Changes

- 7f65be1: TextArea: Fixed min height

## 4.0.2

### Patch Changes

- f7bfcdb: Tabs Get a more distinct colour for unselected tab labels

## 4.0.1

### Patch Changes

- e2cebc8: Applies type fixes

## 4.0.0

### Major Changes

- dd12f20: Migrates Overdrive to vanilla extract

## 3.0.0

### Major Changes

- eb36462: Overdrive: Migrates styling away from treat to vanilla extract
- aaac596: Migrate to vanilla extract

### Patch Changes

- 4324095: OverdriveProvider: Imports reset styles
- 4324095: OverdriveProvider: Imports global fonts
- 2623174: fixes list of files with side effects
- 03ca973: Autosuggest: Replaces deprecated fill-available with stretch
- 56edcaf: Overdrive: Gets file extentions for imports
- 2fbe7bf: OverdriveProvider: Accepts runtime breakpoint token
- 4324095: Compiles released package to JS
- 4858d44: Compiles Overdrive package into JS
- 36736c3: useMedia
- ec17939: Adds babel react preset
- 965c7ed: Portal: Makes theme wrapping optional
- 19d14a1: Multiple theming fixes
- aa5d74b: Portal: Removes memo
- 4324095: Reverts compiling to js
- 713b1a3: Oderdrive: Fixed type generation for released package
- 4b3b1ec: Adds inhouse babel config
- ca4e971: Portal: Fixes unwrapped version
- 158d3bb: Accept custom runtime breakpoint tokens

## 3.0.0-next.18

### Patch Changes

- Fixes type generation for released package

## 3.0.0-next.17

### Patch Changes

- useMedia

## 3.0.0-next.16

### Patch Changes

- Portal: Removes memo

## 3.0.0-next.15

### Patch Changes

- Portal: Fixes unwrapped version

## 3.0.0-next.14

### Patch Changes

- Portal: Makes theme wrapping optional

## 3.0.0-next.13

### Patch Changes

- OverdriveProvider: Accepts runtime breakpoint token

## 3.0.0-next.12

### Patch Changes

- Accept custom runtime breakpoint tokens

## 3.0.0-next.11

### Patch Changes

- Autosuggest: Replaces deprecated fill-available with stretch

## 3.0.0-next.10

### Patch Changes

- fixes list of files with sideeffects

## 3.0.0-next.9

### Patch Changes

- ec17939: Adds babel react preset

## 3.0.0-next.8

### Patch Changes

- Overdrive: Gets file extentions for imports

## 3.0.0-next.7

### Patch Changes

- Adds inhouse babel config

## 3.0.0-next.6

### Patch Changes

- OverdriveProvider: Imports global fonts

## 3.0.0-next.5

### Patch Changes

- OverdriveProvider: Imports reset styles

## 3.0.0-next.4

### Patch Changes

- Compiles released package to JS

## 3.0.0-next.3

### Patch Changes

- Reverts compiling to js

## 3.0.0-next.2

### Patch Changes

- Compiles Overdrive package into JS

## 3.0.0-next.1

### Patch Changes

- Multiple theming fixes

## 3.0.0-next.0

### Major Changes

- eb36462: Overdrive: Migrates styling away from treat to vanilla extract
- aaac596: Migrate to vanilla extract

## 3.0.0-next.1

### Major Changes

- Migrate to vanilla extract

## 3.0.0-next.0

### Major Changes

- Overdrive: Migrates styling away from treat to vanilla extract

## 2.7.0

### Minor Changes

- f982d1c: Upgraded to react v18 alpha
- 0fa7afd: Overdsrive: Gets compiled into javascripts and typescript types
- 7033333: Hooks: New useAttachedBoxes helper hook
- f15d951: Hooks: New useResponsiveValue value hook

### Patch Changes

- b7e6aae: Adds relese script
- 25dda76: Attached Boxes: Accept default box props
- 85e9ceb: StandardModal: Hides it's frame overflow
- d08c689: Badge: Gets new large size
- 96a8299: NumberInput: Gets new preventMouseWheel prop to prevent value change
  while scrolling
- fd3cea4: AttachedBoxes: Do not get default paddings
- 7f2122b: Adds more utils root export
- b7e6aae: Overdrive: Gets files list added to package.json
- b7e6aae: Fixes main file
- 006435e: StandardModal: Gets narrow and skinny sizes
- d89cd04: LoadingBox Accepts default Box props
- b7e6aae: Overdrive index main index files fixed
- ded7b5d: Inputs: Get their hover states going to a darker shade
- 8b1f6df: useResponsiveValue: Gets exported from libs root
- fd3cea4: AttachedBoxes: Accept external classnames
- ff9a789: Sets index.ts as main entry file
- ba85147: Overdrive: Multiple export changes
- 5c1b018: Publish command: Nolonger compiles to JS

## 2.7.0-next.18

### Patch Changes

- Overdrive: Multiple export changes

## 2.7.0-next.17

### Patch Changes

- Badge: Gets new large size

## 2.7.0-next.16

### Patch Changes

- Publish command: Nolonger compiles to JS

## 2.7.0-next.15

### Patch Changes

- Adds more utils root export

## 2.7.0-next.14

### Patch Changes

- Sets index.ts as main entry file

## 2.7.0-next.13

### Patch Changes

- Fixes main file

## 2.7.0-next.12

### Patch Changes

- Overdrive index main index files fixed

## 2.7.0-next.11

### Patch Changes

- Overdrive: Gets files list added to package.json

## 2.7.0-next.10

### Patch Changes

- Adds relese script

## 2.7.0-next.9

### Minor Changes

- Overdsrive: Gets compiled into javascripts and typescript types

## 2.7.0-next.8

### Patch Changes

- NumberInput: Gets new preventMouseWheel prop to prevent value change while
  scrolling

## 2.7.0-next.7

### Patch Changes

- StandardModal: Hides it's frame overflow

## 2.7.0-next.6

### Patch Changes

- StandardModal: Gets narrow and skinny sizes

## 2.7.0-next.5

### Patch Changes

- LoadingBox Accepts default Box props

## 2.7.0-next.4

### Patch Changes

- AttachedBoxes: Do not get default paddings
- AttachedBoxes: Accept external classnames

## 2.7.0-next.3

### Patch Changes

- Attached Boxes: Accept default box props
- 8b1f6df: useResponsiveValue: Gets exported from libs root

## 2.7.0-next.2

### Minor Changes

- 7033333: Hooks: New useAttachedBoxes helper hook
- f15d951: Hooks: New useResponsiveValue value hook

## 2.7.0-next.1

### Patch Changes

- ded7b5d: Inputs: Get their hover states going to a darker shade

## 2.7.0-next.0

### Minor Changes

- Upgraded to react v18 alpha

## 2.6.3

### Patch Changes

- f6e8135: AutoSuggest: Gets increased results fylout maxHeight value

## 2.6.2

### Patch Changes

- 23780cc: Autosuggest: Gets a fix for white background under round edges

## 2.6.1

### Patch Changes

- d2ba68a: AutoSuggest: Gets white background for results ul element

## 2.6.0

### Minor Changes

- b625d7c: AutoSuggest: Gets a clear input button when with value
- b625d7c: AutoSuggest: Gets enforced inline options view

## 2.5.1

### Patch Changes

- 7072055: Toaster: gets primary, secondary and shine variants

## 2.5.0

### Minor Changes

- 9411d17: MinimalModal: New MinimalModal component with StandardModal features
  but without any baked in UI

## 2.4.4

### Patch Changes

- 97f8b2d: Button: Uses theme secondary colour for secondary variation border

## 2.4.3

### Patch Changes

- a3908d9: AutoSuggest: Gets fix for fullscreen veiw resizing html tag width to
  0

## 2.4.2

### Patch Changes

- e7fe560: Inputs: Get stories with no notch

## 2.4.1

### Patch Changes

- dd39f3a: Overdrive Themes: Gets a new flat theme added

## 2.4.0

### Minor Changes

- 4c96195: Theming: All explicitly set component colours now use theme based
  colours

## 2.3.1

### Patch Changes

- a631d85: SelectInput: Gets option to be passed a custom field icon

  AutoSuggest: Gets option to be passed a custom field icon

## 2.3.0

### Minor Changes

- f4eb420: Input fields: Get a loading state

## 2.2.8

### Patch Changes

- 75d6708: Checkbox: Accepts ref

  RadioGroup: Accepts ref

  Radio: Accepts ref

## 2.2.7

### Patch Changes

- e004bff: Text: Gets capitalise text transform prop

## 2.2.6

### Patch Changes

- b328760: Box: Gets padding reset for field and fieldset elements

  AutoSuggest: Gets fix for exception when clicking outside an open AutoSuggest

## 2.2.5

### Patch Changes

- 075e32e: useBoxStyles: Borders paddings and margins are no longer rest on
  block elements
- 075e32e: Heading: Gets explicit reset styles
- 6068142: AutoSuggest: Fixed undefined error caused by blurring out of
  AutoSuggest

## 2.2.4

### Patch Changes

- ee67f76: TextLink: Gets inline reset styles

  ProgressSpinner: Gets svg and block resets for the animates SVG

## 2.2.3

### Patch Changes

- 340da9a: Text: Gets explicit reset styles for span and p

  field: Gets explicit reset styles

  fieldset: Gets explicit reset styles

## 2.2.2

### Patch Changes

- a3274cb: useBoxStyles: Applies base reset styles to div elements
- a3274cb: TextAreaInput: Gets base input reset styles

## 2.2.1

### Patch Changes

- 0e10140: useBoxStyles: Base reset styles now spread individually into element
  type reset styles

## 2.2.0

### Minor Changes

- 667876a: **Checkboxes**: Disabled mode gets reduced opacity

  **Radio**: Disabled mode gets reduced opacity

## 2.1.9

### Patch Changes

- 252f512: Upgrades treat to latest
- ca5cb40: **Heading**: Heading component _should_ pass all text style props
  down

## 2.1.8

### Patch Changes

- d9b96c6: **StandardModal**: Fixes mobile view to be pinned to the bottom and
  table view is all rounded corners
- 99bc4f9: **Stepper**: Fixes extra re-render on each change

## 2.1.7

### Patch Changes

- 977a99f: **Section**: Introduces a new small option for width values

## 2.1.6

### Patch Changes

- 463422c: **Badge**: Fixes default text style colour incorrect style ordering
  ordering

## 2.1.5

### Patch Changes

- 42057f4: **Badge**: Fixes inverted text style colours and incorrect ordering
  caused by [treat](https://github.com/seek-oss/treat)

## 2.1.4

### Patch Changes

- a54636d: **AutoSuggest**: Fix's it so if Suggestions is ever undefined or
  empty, that the nextFn doesnt fail
- dec98ef: **StandardModal**: The main region to be wrapped in a flex to allow
  stretching children

## 2.1.3

### Patch Changes

- c81a433: **SelectInput**: Fixes wrong prop type needed

## 2.1.2

### Patch Changes

- 1d4b39e: **SelectInput**: Increases target click area to cover the full width
  of component.

## 2.1.1

### Minor Changes

- 052a024: Corrected types to be more type safe and accurate.

  Notably \`<Box>\`. Seeing as we \`createElement\`, we fixed types to only allow
  \`IntrinsicElements | JSXElementConstructor\`. As such, any \`"button"\` or
  \`TextLink\` prop values will work. However, \`<TextLink />\` will not.

## 2.0.27

### Patch Changes

- 648ec6a: **Inputs:** Introduces \`reserveHintSpace\` prop—to _reserve_ the space
  that would otherwise be occupied by the hint text.

  Super useful in stacked forms with validation, so that page layout shifts
  don't occur.

## 2.0.26

### Patch Changes

- dd3da7e: **Modal:** Introduces a focus-trap as well as correct some Concurrent
  Mode flickering.
- dd3da7e: **Box:** Adds \`opacity\` prop

## 2.0.25

### Patch Changes

- 4ce4fc6: **NumberInput:** Adds support for the html \`step\` attribute.

## 2.0.24

### Patch Changes

- 8914008: **Box:** Adds \`inlineFlex\` as a display prop
- 5bbe87a: **Tabs:** Adds new renderInactivePanes prop to render tabs that are
  inactive.

  By default, TabPanes themselves only render when they are active. Sometimes in
  certain cases you'd want to preserve the local state within those tabs as a
  user switches between tabs. Setting \`renderInactivePanes\` on TabPanes will be
  rendered but visually hidden.

  **Example:**

  \`\`\`jsx
  <Tabs active={0}>> > > > > > > } t > ></Tabs>
  \`\`\`

- 7131a5f: **Tabs:** Fixes a visual quirk when indications are mixed with
  non-indicators

## 2.0.23

### Patch Changes

- c585765: **Heading:** Adds an \`id\` prop which is applied directly to the
  underlying element

## 2.0.22

### Patch Changes

- 5c913cc: Box: Allow non-intrinsics as Box \`is\` prop as well. With this change
  you can send things in like \`svg\`'s, or other components themselves.
- e11909f: Text: Adds a \`text-transform\` prop to allow uppercasing text

## 2.0.21

### Patch Changes

- 47335f6: Meta: FIxed issue where the icon and label would wrap
- 230367f: SimplePagination: Should be centered in it's parent. Seeing as it's
  parent spans 100% width, this centering is now explicit.

## 2.0.20

### Patch Changes

- bf51bbe: Fix: Added missing re-exports from our "to-monorepo" migration

## 2.0.19

### Patch Changes

- c13df61: StandardModal: Fixes the issue where a mouseup on the backdrop
  triggered the requestClose callback. Despite the click originating on the
  modal itself. So now the callback will not fire.

## 2.0.18

### Patch Changes

- 63d81e5: Major refactor of how \`treat\` files get used in our project. Instead
  of a redefinition of _shared_ styles such as margin/padding. We now instead
  prefer the usage of \`useBoxStyles\` or the \`Box\` component.

  There _should_ be no real regression in terms of usage api.

- 63d81e5: Box: pointerEvents value can now be passed to \`Box\` and
  \`useBoxStyles\` as 'none' or undefined.
- 63d81e5: BulletText: Now accepts an \`is\` prop, such that it's element can be
  changed. This is really because 9/10 times you'd be rendering this in a
  \`Stack\`, which already handles the \`ul/li\` couple.

  **FEATURES**

  \`\`\`jsx
  <Stack is="ul">> ></Stack>
  \`\`\`

  which already wraps each child in an \`li\`.

## 2.0.17

### Patch Changes

- fbee5c0: AutoSuggest: Now has a full width wrapping box

## 2.0.16

### Patch Changes

- 6d9e5b5: Reset: Table reset is no longer global. So use \`<Box is="table" />\`

  \`\`\`diff
  -<table>
  +<Box is="table">
  \`\`\`

- 6d9e5b5: Inline: Supports alignX to position items on the x axis aka;
  \`justifyContent\`.
- 6d9e5b5: Reset: Globally set overflowX to hidden
- c90d645: Stepper: When pressing Home/End it should no longer jump to the end
  of the page.
- 6d9e5b5: Table: Introduces Tables

  Implemented as a css-grid, so column widths are to be defined in
  gridTemplateColumns. All components in this scope accept a ref property.

  Please note! In order to remain structurally WAI-ARIA compliant; the
  \`TableRowGroup\` must be placed around the _traditional_ \`tbody\` and \`thead\`.

  **FEATURES**

  ### Example

  \`\`\`jsx
  <Table columnTemplate="repeat(2, auto)">></Table>
  \`\`\`

  ### Sticky Header

  \`\`\`diff
  -<Table columnTemplate="repeat(2, auto)">
  +<Table stickyHead columnTemplate="repeat(2, auto)">
  >
  >
  >
  \`\`\`

  ### Sorting Columns

  \`\`\`diff
  <Table columnTemplate="repeat(2, auto)">
  >
  >
  -            <TableHeadCell>Col 1</TableHeadCell>
  +            <TableHeadCell sort="asc" onSortChange={}>Col 1</TableHeadCell>
  \`\`\`

  A column can only have _sort_ functionality when the \`sort\` prop is set to
  either \`asc | desc | none\`. An \`onSortChange\` callback when applied to the
  cell that allows observing this. This callback will send the _new_ sort to
  have applied to it. This is a stateless component, so make sure you wire the
  value back into \`sort\`.

  ### Row Clicking

  \`\`\`diff
  <Table columnTemplate="repeat(2, auto)">
  >
  -        <TableRow>
  +        <TableRow onClick={}>
  >
  \`\`\`

  Please note; that if you're also tracking clicks of cell buttons, to check the
  currentTarget of whether to apply the callback.

## 2.0.15

### Patch Changes

- 5353a1a: Box: Added textAlign as a prop

  Worth noting that we want to deprecate the use of \`align\` in our
  \`useTextStyles\`. As it's now shifted to our box. The \`align\` prop will still
  remain on the \`Text\` component.

  **FEATURES**

  \`\`\`jsx
  <Box textAlign="center" />
  \`\`\`

- 715b035: Box: Added userSelect prop to disable selecting its content
- 987a68b: VisuallyHidden: Added brand-new component to visually hide content

  **FEATURES**

  \`\`\`jsx
  <VisuallyHidden>hello screen reader</VisuallyHidden>
  <Text>
  o
  >
  </Text>
  \`\`\`

- e2f4a5b: Text: Allow setting a display override

  **FEATURES**

  \`\`\`jsx
  <Text is="span" display="inlineBlock">
    k
  </Text>
  \`\`\`

- 175cb09: Icon: Child svg's are cloned and positioned to the size of the parent

## 2.0.14

### Patch Changes

- 5428b9e: LoadingBox: Exposes height and display box props

  **FEATURES**

  \`\`\`jsx
  <LoadingBox height="full" display="inlineBlock" />
  \`\`\`

- e3e5aa9: Box: Display prop inline-block renamed to inlineBlock to be more
  consistent
- a6530d5: Box: Supports sending in a height prop

## 2.0.13

### Patch Changes

- df453b2: Badge: Applies a whiteSpace nowrap to badges, and now truncates
- 292692f: Section: Typing update such that width prop is actually optional
- 52c424f: Inline: Now wrap properly, and support a prop to enable/disable it.
- e0a4291: Box: Introduces flex style props to \`Box\` and \`useBoxStyles\`

  **FEATURES**

  You can now send in \`alignItems\`,\`flexDirection\`, \`flexGrow\`, \`flexShrink\`,
  \`flexWrap\`, \`justifyContent\` to Box and useBoxStyles for whatever you like.

  We have specifically chosen \`alignItems\`, \`flexDirection\`, \`justifyContent\` as
  Responsive candidates as we've found the others won't have a responsive use
  case.

  \`\`\`jsx
  <Box display="flex" width="full" justifyContent="center">
    >
  </Box>
  \`\`\`

## 2.0.12

### Patch Changes

- 62c7111: Stack: A Renamed prop from spacing to space

  eg:

  \`\`\`diff
  <Stack is="ul"
  -    spacing="3">
  +    space="3">
  >
  >
  >
  </Stack>
  \`\`\`

- 822863d: Inline: Supports inline dividers between elements.

  Supports, text, numbers or elements.

  **FEATURES**

  \`\`\`jsx
  <Inline dividers>> > > ></Inline>
  \`\`\`

- a0fce92: Text: Exposes a new white-space nowrap prop

  This is an **experimental** prop, we know of one use-case where this can be
  used, but will likely also appear on the Box.

  So do let us know if you're using this, and it hasnt worked in your use-case.

  **FEATURES**

  You can now pass a \`noWrap\` prop to any \`<Text />\` which applies a
  \`white-space: nowrap\` to itself.

  \`\`\`jsx
  <Text noWrap>I wont wrap</Text>
  \`\`\`

## 2.0.11

### Patch Changes

- 358fb4b: Tabs: Incorrectly importing treat files inside treat

## 2.0.10

### Patch Changes

- 0b6c621: Tabs: Adds \`scrollable\`, which scrolls the tabs horizontally on
  smaller devices.

  **FEATURES**

  \`\`\`jsx
  <Tabs>> > > > > ></Tabs>
  \`\`\`

- 729dfdd: Input: Notchless inputs will no longer break when part of a flex
  container

## 2.0.9

### Patch Changes

- 0b59110: Flatten fragments when provided as children

  Will now support fragments and otherwise boolean children that previously
  would not have worked:

  \`\`\`jsx
  <Stack>> ( > > > > > } ></Stack>
  \`\`\`

  > which would have the past not had lines 1-3 spaced evenly.

  this was also true for: \`Actions\`, \`Inline\`, \`TabList\`, \`TabPanes\` and
  \`Stack\`. Which have been rectified.

## 2.0.8

### Patch Changes

- 55ee559: Positioner: Removes usingPositioner

  **FEATURES**

  Removes the usingPositioner HoC in favour of a plain-old component that'll
  gives us the ability to send _all_ our Box props onto it. It also aids in
  corrected aria-\\* props.

## 2.0.7

### Patch Changes

- b9a2c45: InputBase: Allow for notchless inputs

  **FEATURES**

  Sometimes the notch behavior won't work because of its context - much like an
  input that sits within a table, where the column already denotes what should
  be entered into the input.

  > Please be aware that this should be avoided, as in most cases we should
  > notch, so a user knows what's in the input especially when its defaulted.

- 7736914: Box: Adds an overflow prop and allows className to be clsx compatible

  **FEATURES**

  \`ClassName\` can now be sent in directly to Box instead of through clsx.

  eg.

  \`\`\`diff
  - <Box className={clsx(styles.one, styles.two)}>
  + <Box className={[styles.one, styles.two]}>
  o
  </Box>

  - <Box className={clsx({[styles.one]: maybeDoMe}, styles.two)}>
  + <Box className={[{[styles.one]: maybeDoMe}, styles.two]}>
  o
  </Box>
  \`\`\`

- 17d2354: Stack: Expose the Box width on Stack
- 475601c: Tabs: Now always fills the width of its parent

## 2.0.6

### Patch Changes

- d1c6b09: responsiveProps: Fix argument where void is not the same as undefined

## 2.0.5

### Patch Changes

- 4df7e83: AutoSuggest: Introduce a autoWidth prop that either will size the
  flyout to either the width of the children, or the input.

  **FEATURES**

  \`<AutoSuggest>\` can now be given a \`autoWidth\` prop that will auto the width
  in relation to setting the width, or for it to be automatic.
  - \`autoWidth={true}\` means, size the flyout to the width of flyout children
    "automatically"
  - \`autoWidth={false}\` means to set to the width of the select input.

  eg:

  \`\`\`jsx

  // size to the width of the flyout children
  <AutoSuggest
  "
  }
  h
  />

  // size to the width of the input (current behaviour)
  <AutoSuggest
  "
  }
  />

  \`\`\`

- 378e5da: AutoSuggest: Input search types to remove the webkit clear button

  **FEATURES**

  When we reset input type searches, we incorrectly "hid" the webkit search
  buttons, this aims to correct that.

- eb3cf9d: AutoSuggest: Support the usage of passing a ref down to the
  implemented input

  **FEATURES**

  \`<AutoSuggest>\` can now be given a ref which will be passed down to the
  underlying input.

  eg:

  \`\`\`tsx
  const myRef = useRef<HTMLInputElement | null>(null);

  <AutoSuggest ref={myRef} value={null} placeholder={'My AutoSuggest'} />;
  \`\`\`

- bab9cd2: InputBase: Always full width the input wrapper

## 2.0.4

### Patch Changes

- 801c254: Positioner: Uses Popper.js to run the flyouts.

  **FEATURES**

  **\`<Positioner />\`** uses Popper.js, as it offers a wide array of performance
  improvements and caters for some edge-cases, like when the'yre nested etc.

  Few stats: we use popper-lite which is rated at 3.73Kb minified and
  compressed. Now getOptimalPosition was about 1.3Kb minified and compressed.
  However, it had a few holes, and when I looked at what it'll take to implement
  the features to solve the holes - we'd probably still beat the file size, but
  not by much...

  So with that once internal bandwidth increase this'll likely be revisited -
  and perhaps utilize \`detectOverflow\` as a roll-your-own solution.

- 0964a1d: useNegativeMargin: Correctly fill columns to their parents width

  **BUG FIXES** Columns were not completely filling its parent due to negative
  margins

## 2.0.3

### Patch Changes

- 15f486c: Modals: Now uses a shared \`<Portal />\` component.

  **FEATURES**

  **\`<Portal />\`** component allowing for shared Portaling of components to
  inside a container.

  Responsibility: Rendering a child into a container, which by default is
  \`window.body\`.

  eg:

  \`\`\`jsx
  // Input
  <div>
  g
  >
  >
  >
  </div>

  // Result
  <body>
  >
  >
  </body>
  \`\`\`

  **\`<Modal />\`** is in charge of handling a backdrop - which also directly uses
  the new \`<Portal>\` component.

  Responsibility: Renders a child into a Portal, with a backdrop and correct
  aria attributes applied.

  You can give this component \`hideBackdrop?: boolean\` prop to disable the
  backdrop. Also; if you wish to remove the fadeIn/fadeOut animation, a
  \`transition?: boolean\` can also be provided.
  - Removes \`<ModalPortal />\` in favor of \`<Modal />\`
  - Deprecated \`withModal\`, which could simply just use the Modal component

    Worth noting that a \`role="presentation"\` is applied to the \`Modal\`, so
    consumers should be applying a \`role="none presentation"\` to their direct
    parent, if you wish content to be read out.

    eg:

    \`\`\`jsx
    <Modal isOpen={true} onRequestClose={function () {}}>
      >
    </Modal>
    \`\`\`

## 2.0.2

### Patch Changes

- 6c3ae76: Tabs: Support stretching tablist items to the width of the container

  **FEATURES**

  **\`<TabList />\`**

  In small contexts, like sidebars, or mobile viewports with minimal tablist
  items. It makes sense to stretch items to meet the width of the container.

  eg:

  \`\`\`
  <Tabs>
  >
  >
  >
  >
  </Tabs>
  \`\`\`

- 302405b: Alert: Inline is now full width

  **Features**

  \`<Alert />\`

  When passing the \`inline\` prop, in the past it was maxWidth 640px - which in
  inline contexts, you'd want to span the entire width of its container.

- 3bcf649: Adds the Inline and Section layout components

  **Features**

  Breakpoints have been amended to follow (mobile first):
  - \`tablet\` is iPad Mini width less 25%, so any device greater than 768px
  - \`desktop\` we are considering as iPad Pro width less 25%, so any device
    larger than 1024px
  - \`largeDesktop\` is taken as a 1920x1080 less 25%, so any device larger than
    1440px

  all at landscape.

  **\`<Inline />\`**

  When you're wanting to \`inline\` something. Like a badge list; you can use use
  the \`<Inline />\` component to solve this.

  eg:

  \`\`\`jsx
  <Inline>> > ></Inline>
  \`\`\`

  **\`<Section />\`**

  A component that wraps its children, setting a \`max-width\` and centering on
  the screen. This will generally sit high up in the component tree. It offers 2
  widths \`medium\` and \`large\`. The medium width is intended for smaller more
  concise layouts - like our Afterpay landing, or Uber landing. Were as the
  \`large\` will probably be more for our Leads or Bookings list screens.

  When coupled with \`Columns\` we effectively have a full fletched layout system,
  that can 🤷‍ replace our \`ContainedLayout\` and \`ContentOnlyLayout\` internal
  components.

  To solve the \`ThreeColumnLayout\` and \`TwoColumnLayout\` we can build internal
  abstractions that extend this perhaps.

  eg:

  \`\`\`jsx
  <Section width="medium" paddingX={['3', , 'none']}>
    >
  </Section>
  \`\`\`

- f9dac97: Inline: Supporting alignY responsive prop StarRating: Consumes
  \`<Inline />\`

  **FEATURES**

  **\`<Inline />\`**

  Now supports an alignY responsive prop to vertically center its items to
  either \`top | center | bottom\`, eg: \`<Inline alignY="center">\`

  **\`<StarRating />\`**

  Uses the \`<Inline />\` component instead of columns, so should use less DOM

## 2.0.1

### Patch Changes

- c66b727: Anchors are now cursor pointer by default

  Seeing as we use \`<TextLink />\` or \`<Box is="a" href="" />\` in a few places,
  it only makes sense to use \`a { cursor: pointer }\`.

- 57b8cf3: Actions now filters out undefined or null children

  **\`<Actions />\`**

  Removed the className prop, this will slowly start happening across the stack.

  \`\`\`diff
  -<Actions className="test">
  +<Actions>
  .
  </Actions>
  \`\`\`

## 2.0.0

### Major Changes

- 8881bdd: Styles are now \`treat\` driven.

  **A few changes**
  - \`OverdriveProvider\` must now be provider
  - \`ToastProvider\` must also be provided when using a \`useToast\`
  - \`@autoguru/overdrive/reset\` must be given first.

  ... and a whole series of other things. Please consult to the PR (#273) to get
  a better idea of what's changed.

### Patch Changes

- 230a3cd: Forces explicit text colours to Button hover and active states
`;function a(n){return e.jsxs(e.Fragment,{children:[e.jsx(s,{title:"Changelog"}),`
`,e.jsx(i,{children:r})]})}function m(n={}){const{wrapper:t}={...o(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(a,{...n})}):a()}export{m as default};
