import {
	CarIcon,
	CheckCircleIcon,
	CreditCardIcon,
	CurrencyDollarIcon,
	GasPumpIcon,
	SignOutIcon,
	SteeringWheelIcon,
	StorefrontIcon,
	ChartBarIcon,
	ClipboardCheckIcon,
	GaugeIcon,
	GearIcon,
	HouseLineIcon,
	type IconType,
	ReceiptIcon,
	UserCircleIcon,
	UsersIcon,
	WrenchIcon,
} from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, {
	type MouseEventHandler,
	type ReactNode,
	useLayoutEffect,
	useRef,
	useState,
} from 'react';
import { expect, fn, waitFor, within } from 'storybook/test';

import { overdriveTokens as vars } from '../../themes/theme.css';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Heading } from '../Heading/Heading';

import { SideNav, type SideNavProps } from './SideNav';
import { SideNavItem } from './SideNavItem';
import { SideNavSection } from './SideNavSection';

const GUIDE = `
\`SideNav\` is the vertical navigation rail of an application shell. Compose it
from \`SideNavItem\` (one destination) and \`SideNavSection\` (a labelled
group of items, collapsible unless you say otherwise).

**The current page stands out.** It is tinted, carries a bar on its leading
edge and has a heavier label, so it is never marked by colour alone. An open
section is not tinted: only its caret turns, so the rail has one current row.
A closed section that holds the current page carries the bar and the heavier
label on its header, so the rail always shows where you are.

**Nesting reads as nesting.** In the expanded rail the items of a collapsible
section run beside a rule dropped from the section's icon, start where its
label starts, and are set a step smaller than the rows around them. An item
never sits to the left of the section that holds it. Its row still runs the
width of the rail, so the current page is marked the same way at every level. A section that cannot be closed has
a small group label for a header, over items drawn like any other.

**The shell owns the width.** \`type="textIcon"\` draws icons with labels and
fills the column it is placed in: give it a grid track or a wrapper of the
width you want. It is never narrower than four icon-only rails, 240 px in the
base theme, because under that a label has no room. \`type="iconOnly"\` draws
icons alone and sizes itself, so let the column follow it. Place the rail in a
flex or grid shell, which stretches it to full height. The rail stores nothing:
read the preference (a cookie, say) on the server and pass \`type\`, so the
first paint is already the right width. Every row keeps its height and its
place when the layout changes.

**Changing layout.** When \`type\` changes after the first paint, the labels
fade in rather than appear in one frame; the rail's width doesn't move,
because it is the shell's. To move it, the shell animates its own column:
measure the column before and after the change and animate
\`grid-template-columns\` between the two, unless the reader has asked for
less motion. *Animated shell* shows the recipe.

**No half labels.** A label is shown in full or not at all. From the tablet
breakpoint up the rail is a column: a label too long for it is cut with an
ellipsis, with most of it still showing, and is shown in full in a tooltip
beside the row on hover and focus. Below that breakpoint the expanded rail is
a menu on a touch screen, where nothing hovers, so a long label wraps instead.

**Icon-only.** The icon-only rail draws no label: the label is the accessible
name and the tooltip. There a collapsible section is set off by a hairline
above and below, its header keeps a small caret in its corner that points the
way the section opens, and a group label becomes a hairline. Give every item
an icon if the rail can be shown icon-only. One without shows the first two
characters of its label in a small tile, which two items can share.

**It is navigation, not a menu.** Every item stays in the Tab order and is
activated with Enter (links) or Enter and Space (buttons). A section header is a
disclosure button with \`aria-expanded\`. The current page carries
\`aria-current="page"\`.

**Motion.** The tint fades and the caret turns: opacity and transform only.
Nothing moves or resizes, and both are off under \`prefers-reduced-motion\`. A rail that has scrolled shows a
hairline on the edge its rows run under.

**Colour.** One neutral tint does all the work. Hover shows part of it. A
pressed row and the current page show it in full, and the current page adds
the bar and the heavier label.

**Icons.** Give every row at the top level an icon, or none. A row without
one starts where the icons do, so a mix leaves the labels in two columns.

**Every string is yours.** Labels and the landmark's \`aria-label\` are props,
so pass translated text. \`aria-label\` defaults to "Main".
`;

/** One row of the story's navigation: an item, or a section when it has `items`. */
interface NavEntry {
	label: string;
	icon?: IconType;
	href?: string;
	selected?: boolean;
	disabled?: boolean;
	/** Makes the entry a section holding these items */
	items?: NavEntry[];
	/** Section only: its starting state, held by the story (controlled) */
	open?: boolean;
	/** Section only */
	collapsible?: boolean;
}

type StoryArgs = SideNavProps & {
	/** Story-only: the navigation to draw. All copy lives here. */
	entries: NavEntry[];
	/** Story-only: called when an item without an `href` is activated */
	onItemClick?: MouseEventHandler<HTMLElement>;
};

interface EntryProps {
	entry: NavEntry;
	onItemClick?: MouseEventHandler<HTMLElement>;
}

const Entries = ({
	entries,
	onItemClick,
}: Pick<StoryArgs, 'entries' | 'onItemClick'>) =>
	entries.map((entry) => (
		<Entry key={entry.label} entry={entry} onItemClick={onItemClick} />
	));

/** Holds a section's state when the story sets `open`: the controlled route. */
const ControlledSection = ({ entry, onItemClick }: EntryProps) => {
	const [open, setOpen] = useState(entry.open);
	return (
		<SideNavSection
			label={entry.label}
			icon={entry.icon}
			collapsible={entry.collapsible}
			open={open}
			onOpenChange={setOpen}
		>
			<Entries entries={entry.items ?? []} onItemClick={onItemClick} />
		</SideNavSection>
	);
};

const Entry = ({ entry, onItemClick }: EntryProps) => {
	const { items, open, collapsible, ...item } = entry;
	if (!items) {
		return (
			<SideNavItem
				{...item}
				onClick={item.href === undefined ? onItemClick : undefined}
			/>
		);
	}
	if (open !== undefined) {
		return <ControlledSection entry={entry} onItemClick={onItemClick} />;
	}
	return (
		<SideNavSection
			label={item.label}
			icon={item.icon}
			collapsible={collapsible}
		>
			<Entries entries={items} onItemClick={onItemClick} />
		</SideNavSection>
	);
};

/**
 * Story-only: the column the stand-in shell gives the expanded rail, since
 * SideNav carries no width of its own for that layout. It is 17.5rem from the
 * tablet breakpoint (48rem) up. Below that the rail takes the screen, as an
 * open menu does on a phone. The icon-only rail sizes its column itself.
 */
const columnStyle = (type: SideNavProps['type']) =>
	type === 'iconOnly'
		? undefined
		: { inlineSize: 'max(17.5rem, min(100%, (48rem - 100vw) * 9999))' };

/** Story-only: the label of the current page, wherever it is nested. */
const currentLabelOf = (entries: NavEntry[]): string | undefined => {
	for (const entry of entries) {
		if (entry.selected) return entry.label;
		const nested = entry.items ? currentLabelOf(entry.items) : undefined;
		if (nested) return nested;
	}
	return undefined;
};

/**
 * A stand-in for the application shell: the rail in a column of its own,
 * stretched beside the page. On a narrow screen the expanded rail is the
 * whole screen, so the page is left out there.
 */
const Shell = ({
	nav,
	type,
	title,
}: {
	nav: ReactNode;
	type?: SideNavProps['type'];
	title?: string;
}) => (
	<Box display="flex" style={{ minBlockSize: '30rem' }}>
		<Box display="flex" flexShrink="0" style={columnStyle(type)}>
			{nav}
		</Box>
		<Box
			flexGrow="1"
			backgroundColor="emphasisLight"
			display={type === 'iconOnly' ? 'block' : ['none', 'block']}
			padding="6"
			style={{ minInlineSize: 0 }}
		>
			{title ? (
				<Heading as="h2" size="h3">
					{title}
				</Heading>
			) : null}
			<Box
				marginTop="5"
				style={{
					backgroundColor: vars.color.background.default,
					blockSize: '12rem',
					border: `${vars.border.width['1']} solid ${vars.color.border.default}`,
					borderRadius: vars.border.radius.md,
				}}
			/>
		</Box>
	</Box>
);

const HOME = 'Home';
const BOOKINGS = 'Bookings';
const REPORTS = 'Reports';
const TOOLTIP = 'tooltip';
const LINK = 'link';
const EXPANDED = 'aria-expanded';
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const TOGGLE_LABEL = 'Toggle navigation width';

const ENTRIES: NavEntry[] = [
	{ label: HOME, icon: HouseLineIcon, href: '#home', selected: true },
	{ label: BOOKINGS, icon: ClipboardCheckIcon, href: '#bookings' },
	{ label: 'Vehicles', icon: CarIcon, href: '#vehicles' },
	{
		label: REPORTS,
		icon: ChartBarIcon,
		items: [
			{ label: 'Spend', href: '#spend' },
			{ label: 'Invoices', href: '#invoices' },
		],
	},
	{
		label: 'Settings',
		icon: GearIcon,
		open: false,
		items: [
			{ label: 'Profile', href: '#profile' },
			{ label: 'Team', href: '#team' },
		],
	},
];

const meta = {
	title: 'Components/Side Nav',
	component: SideNav,
	subcomponents: { SideNavSection, SideNavItem },
	tags: ['new'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: { component: GUIDE },
		},
	},
	args: {
		type: 'textIcon',
		'aria-label': 'Main',
		entries: ENTRIES,
		onItemClick: fn(),
	},
	argTypes: {
		type: { control: 'inline-radio', options: ['textIcon', 'iconOnly'] },
		children: { table: { disable: true } },
		className: { table: { disable: true } },
		testId: { table: { disable: true } },
	},
	render: ({ entries, onItemClick, ...args }) => (
		<Shell
			type={args.type}
			title={currentLabelOf(entries)}
			nav={
				<SideNav {...args}>
					<Entries entries={entries} onItemClick={onItemClick} />
				</SideNav>
			}
		/>
	),
} satisfies Meta<StoryArgs>;

export default meta;

type Story = StoryObj<StoryArgs>;

/** The whole page: tooltips are drawn in a portal outside the canvas. */
const page = (canvasElement: HTMLElement) =>
	within(canvasElement.ownerDocument.body);

/** Longer than a tooltip takes to open after focus. */
const TOOLTIP_SETTLE_MS = 200;

/** Every tooltip now open, anywhere on the page. */
const openTooltips = (canvasElement: HTMLElement) =>
	page(canvasElement).queryAllByRole(TOOLTIP);

/**
 * Whether the screen is wide enough for the rail to be a column. Only there
 * is a long label cut and given a tooltip; on a narrower screen it wraps.
 */
const isColumnWide = (canvasElement: HTMLElement) =>
	canvasElement.ownerDocument.defaultView!.matchMedia('(min-width: 48rem)')
		.matches;

/**
 * The narrow-screen half of the long-label stories: the long row wraps, so it
 * is taller than a short one, and focus on it opens no tooltip.
 */
const expectWrappedWithoutTooltip = async (
	canvasElement: HTMLElement,
	long: HTMLElement,
	short: HTMLElement,
) => {
	await expect(long.getBoundingClientRect().height).toBeGreaterThan(
		short.getBoundingClientRect().height,
	);
	long.focus();
	// Long enough for a tooltip to have opened, had one been coming.
	await new Promise((resolve) => setTimeout(resolve, TOOLTIP_SETTLE_MS));
	await expect(openTooltips(canvasElement)).toHaveLength(0);
};

/** How much of a row's tint shows: the opacity of the layer that draws it. */
const tintOf = (element: HTMLElement) =>
	getComputedStyle(element, '::after').opacity;

/** The first rail in the canvas: a decorator may draw the story more than once. */
const firstRail = (canvasElement: HTMLElement, name: string) =>
	within(canvasElement).getAllByRole('navigation', { name })[0];

/**
 * Icons with labels, filling the column the shell gives the rail. Items sit
 * directly in the rail or inside a section, whose items start under its
 * label. The current page is tinted, carries a bar on its leading edge and
 * has a heavier label.
 */
export const Standard: Story = {};

/**
 * A section is a disclosure: its header button shows and hides the list below
 * it. Left alone it keeps its own state and starts open. Pass `open` with
 * `onOpenChange` to control it, which is how "Closed to start" begins closed
 * here. `collapsible={false}` turns the header into a small group label over
 * items that are always shown, drawn like any other item. The current page
 * here is inside a section. It is marked as a top-level page is, with its tint
 * and bar inside the section, clear of the section's rule.
 */
export const Sections: Story = {
	args: {
		entries: [
			{
				label: 'Open by default',
				icon: ChartBarIcon,
				items: [
					{ label: 'Spend', href: '#spend', selected: true },
					{ label: 'Invoices', href: '#invoices' },
				],
			},
			{
				label: 'Closed to start',
				icon: GearIcon,
				open: false,
				items: [{ label: 'Profile', href: '#profile' }],
			},
			{
				label: 'Always shown',
				collapsible: false,
				items: [
					{
						label: 'Servicing',
						icon: WrenchIcon,
						href: '#servicing',
					},
					{ label: 'Vehicles', icon: CarIcon, href: '#vehicles' },
				],
			},
		],
	},
};

/**
 * A closed section that holds the current page carries the bar and the
 * heavier label on its header, so the rail always shows where you are. Open
 * the section and the mark moves back to the page itself.
 */
export const CurrentPageInAClosedSection: Story = {
	args: {
		entries: [
			{ label: HOME, icon: HouseLineIcon, href: '#home' },
			{ label: BOOKINGS, icon: ClipboardCheckIcon, href: '#bookings' },
			{
				label: REPORTS,
				icon: ChartBarIcon,
				open: false,
				items: [
					{ label: 'Spend', href: '#spend', selected: true },
					{ label: 'Invoices', href: '#invoices' },
				],
			},
			{
				label: 'Settings',
				icon: GearIcon,
				open: false,
				items: [{ label: 'Profile', href: '#profile' }],
			},
		],
	},
	play: async ({ args, canvasElement, step }) => {
		const rail = within(firstRail(canvasElement, args['aria-label']!));
		const markOf = (name: string) =>
			getComputedStyle(
				rail.getAllByRole('button', { name })[0],
				'::before',
			).content;

		await step('only the section holding the page is marked', async () => {
			await expect(markOf(REPORTS)).not.toBe('none');
			await expect(markOf('Settings')).toBe('none');
		});
	},
};

const STATE = {
	hovered: 'Hovered',
	focused: 'Focused',
	currentHovered: 'Current page, hovered',
	headerHovered: 'Section, hovered',
	headerFocused: 'Section, focused',
	nestedHovered: 'Nested, hovered',
	nestedFocused: 'Nested, focused',
	nestedCurrent: 'Nested, current page',
} as const;

/**
 * Every state of a row, a section header and a nested row. An item with an
 * `href` is a link; without one it is a button. Disabled items leave the Tab
 * order. A pressed row takes the full tint for as long as it is held, and
 * hovering the current page changes nothing. A nested item may carry an icon
 * of its own, which starts where the section's label does.
 *
 * Hover and keyboard focus cannot be held for a snapshot, so the story sets
 * `data-hover` and `data-focus-visible`, which the shared selectors also
 * answer to.
 */
export const ItemStates: Story = {
	args: {
		entries: [
			{ label: 'Default', icon: HouseLineIcon, href: '#default' },
			{ label: STATE.hovered, icon: ClipboardCheckIcon, href: '#hover' },
			{ label: STATE.focused, icon: CarIcon, href: '#focus' },
			{
				label: 'Current page',
				icon: GaugeIcon,
				href: '#current',
				selected: true,
			},
			{
				label: STATE.currentHovered,
				icon: SteeringWheelIcon,
				href: '#current-hover',
				selected: true,
			},
			{ label: 'Button', icon: WrenchIcon },
			{
				label: 'Disabled',
				icon: ReceiptIcon,
				href: '#disabled',
				disabled: true,
			},
			{
				label: STATE.headerHovered,
				icon: ChartBarIcon,
				items: [
					{ label: 'Nested', href: '#nested' },
					{ label: STATE.nestedHovered, href: '#nested-hover' },
					{ label: STATE.nestedFocused, href: '#nested-focus' },
					{
						label: STATE.nestedCurrent,
						href: '#nested-current',
						selected: true,
					},
					{
						label: 'Nested, disabled',
						href: '#nested-disabled',
						disabled: true,
					},
					{
						label: 'Nested, with an icon',
						icon: GasPumpIcon,
						href: '#nested-icon',
					},
				],
			},
			{
				label: STATE.headerFocused,
				icon: StorefrontIcon,
				open: false,
				items: [{ label: 'Directory', href: '#directory' }],
			},
		],
	},
	play: async ({ args, canvasElement }) => {
		// Every rail: a decorator may draw the story once per theme.
		const canvas = within(canvasElement);
		// A name that matches nothing would leave its state undrawn, and
		// the story would still pass.
		const rowsNamed = async (name: string) => {
			const rows = [
				...canvas.queryAllByRole(LINK, { name }),
				...canvas.queryAllByRole('button', { name }),
			];
			await expect(rows.length).toBeGreaterThan(0);
			return rows;
		};

		for (const name of [
			STATE.hovered,
			STATE.currentHovered,
			STATE.headerHovered,
			STATE.nestedHovered,
		]) {
			for (const row of await rowsNamed(name)) row.dataset.hover = '';
		}
		for (const name of [
			STATE.focused,
			STATE.headerFocused,
			STATE.nestedFocused,
		]) {
			for (const row of await rowsNamed(name)) {
				row.dataset.focusVisible = '';
			}
		}

		// A nested row, and with it its tint, bar and focus ring, starts
		// clear of the rule its section drops beside its rows. The icon-only
		// rail draws no rule.
		if (args.type === 'iconOnly') return;
		for (const name of [
			STATE.nestedHovered,
			STATE.nestedFocused,
			STATE.nestedCurrent,
		]) {
			for (const row of await rowsNamed(name)) {
				const list = row.closest('ul')!;
				const rule = getComputedStyle(list, '::before');
				const ruleEnd =
					list.getBoundingClientRect().left +
					Number.parseFloat(rule.left) +
					Number.parseFloat(rule.width);
				await expect(row.getBoundingClientRect().left).toBeGreaterThan(
					ruleEnd,
				);
			}
		}
	},
};

/**
 * Icons alone, one icon and its padding wide. Each label is still the item's
 * accessible name and appears in a tooltip on hover and on keyboard focus;
 * Escape dismisses it.
 * A collapsible section is set off by a hairline above and below. Its header
 * keeps a small caret, still toggles and still reports `aria-expanded`.
 */
export const IconOnly: Story = {
	args: {
		type: 'iconOnly',
		entries: [
			{
				label: HOME,
				icon: HouseLineIcon,
				href: '#home',
				selected: true,
			},
			{ label: BOOKINGS, icon: ClipboardCheckIcon, href: '#bookings' },
			{ label: 'Vehicles', icon: CarIcon, href: '#vehicles' },
			{
				label: REPORTS,
				icon: ChartBarIcon,
				items: [
					{ label: 'Spend', icon: ReceiptIcon, href: '#spend' },
					{ label: 'Team', icon: UsersIcon, href: '#team' },
				],
			},
		],
	},
	play: async ({ args, canvasElement, step, userEvent }) => {
		const rail = within(firstRail(canvasElement, args['aria-label']!));
		const home = rail.getAllByRole(LINK, { name: HOME })[0];
		const bookings = rail.getAllByRole(LINK, { name: BOOKINGS })[0];
		const tooltipLabels = () =>
			openTooltips(canvasElement).map((tooltip) => tooltip.textContent);

		await step('keeps every label as the accessible name', async () => {
			for (const name of [HOME, BOOKINGS, 'Vehicles', 'Spend', 'Team']) {
				await expect(
					rail.getAllByRole(LINK, { name })[0],
				).toBeVisible();
			}
			await expect(
				rail.getAllByRole('button', { name: REPORTS })[0],
			).toHaveAttribute(EXPANDED, 'true');
		});

		await step(
			'shows the label in a tooltip on keyboard focus',
			async () => {
				bookings.focus();
				await waitFor(() =>
					expect(tooltipLabels()).toEqual([BOOKINGS]),
				);
				// The tooltip repeats the name, so it must not also describe the link.
				await expect(bookings).not.toHaveAttribute('aria-describedby');
			},
		);

		await step(
			'dismisses the tooltip with Escape, keeping focus',
			async () => {
				await userEvent.keyboard('{Escape}');
				await expect(tooltipLabels()).toEqual([]);
				await expect(bookings).toHaveFocus();
				bookings.blur();
			},
		);

		await step(
			'does not let tooltips trail behind the pointer',
			async () => {
				await userEvent.hover(home);
				await waitFor(() => expect(tooltipLabels()).toEqual([HOME]));
				await userEvent.hover(bookings);
				// Well inside the pause a hover outlives the pointer by.
				await waitFor(
					() => expect(tooltipLabels()).toEqual([BOOKINGS]),
					{
						timeout: 300,
					},
				);
			},
		);

		await step(
			'keeps the tooltip while the pointer rests on it',
			async () => {
				const surface =
					openTooltips(canvasElement)[0].firstElementChild!;
				// Straight from the row onto its tooltip.
				await userEvent.hover(surface);
				// Longer than that pause.
				await new Promise((resolve) => setTimeout(resolve, 700));
				await expect(tooltipLabels()).toEqual([BOOKINGS]);

				await userEvent.unhover(surface);
				await waitFor(() => expect(tooltipLabels()).toEqual([]));
			},
		);
	},
};

/**
 * Sections in the icon-only rail: an open section holding the current page, a
 * closed one, and a group whose label has become a hairline. One item is
 * disabled.
 */
export const IconOnlySections: Story = {
	args: {
		type: 'iconOnly',
		entries: [
			{ label: HOME, icon: HouseLineIcon, href: '#home' },
			{ label: BOOKINGS, icon: ClipboardCheckIcon, href: '#bookings' },
			{
				label: REPORTS,
				icon: ChartBarIcon,
				items: [
					{
						label: 'Spend',
						icon: ReceiptIcon,
						href: '#spend',
						selected: true,
					},
					{ label: 'Fuel', icon: GaugeIcon, href: '#fuel' },
				],
			},
			{
				label: 'Servicing',
				icon: WrenchIcon,
				open: false,
				items: [
					{ label: 'Vehicles', icon: CarIcon, href: '#vehicles' },
				],
			},
			{
				label: 'Settings',
				collapsible: false,
				items: [
					{
						label: 'Profile',
						icon: UserCircleIcon,
						href: '#profile',
					},
					{ label: 'Team', icon: UsersIcon, href: '#team' },
					{
						label: 'Billing',
						icon: CreditCardIcon,
						href: '#billing',
						disabled: true,
					},
				],
			},
		],
	},
};

/**
 * The least a rail can hold: items with a label and nothing else.
 */
export const WithoutIcons: Story = {
	args: {
		entries: [
			{ label: 'Overview', href: '#overview', selected: true },
			{ label: 'Activity', href: '#activity' },
			{ label: 'Members', href: '#members' },
			{ label: 'Settings', href: '#settings' },
		],
	},
};

/**
 * The densest realistic rail: a whole application's navigation, with open and
 * closed sections, a plain group, and the current page two levels in.
 */
export const ManyItems: Story = {
	args: {
		entries: [
			{ label: HOME, icon: HouseLineIcon, href: '#home' },
			{ label: BOOKINGS, icon: ClipboardCheckIcon, href: '#bookings' },
			{ label: 'Vehicles', icon: CarIcon, href: '#vehicles' },
			{ label: 'Drivers', icon: SteeringWheelIcon, href: '#drivers' },
			{
				label: 'Servicing',
				icon: WrenchIcon,
				items: [
					{ label: 'Schedule', href: '#schedule' },
					{ label: 'History', href: '#history' },
					{ label: 'Recalls', href: '#recalls' },
				],
			},
			{
				label: REPORTS,
				icon: ChartBarIcon,
				items: [
					{ label: 'Spend', href: '#spend', selected: true },
					{ label: 'Invoices', href: '#invoices' },
					{ label: 'Fuel', href: '#fuel' },
					{ label: 'Utilisation', href: '#utilisation' },
				],
			},
			{
				label: 'Suppliers',
				icon: StorefrontIcon,
				open: false,
				items: [{ label: 'Directory', href: '#directory' }],
			},
			{
				label: 'Settings',
				icon: GearIcon,
				collapsible: false,
				items: [
					{
						label: 'Profile',
						icon: UserCircleIcon,
						href: '#profile',
					},
					{ label: 'Team', icon: UsersIcon, href: '#team' },
					{
						label: 'Billing',
						icon: CreditCardIcon,
						href: '#billing',
						disabled: true,
					},
				],
			},
		],
	},
};

/**
 * German. From the tablet breakpoint up a label keeps to one line and never
 * widens the rail: one too long for the row is cut with an ellipsis, stays
 * whole for assistive technology, and is shown in full in a tooltip on hover
 * and focus. On a narrower screen, where the rail is a menu, it wraps. A
 * group label always wraps, so it is never cut.
 */
export const LongCopyInGerman: Story = {
	args: {
		'aria-label': 'Hauptnavigation',
		entries: [
			{
				label: 'Fahrzeugflottenverwaltungsübersicht und Wartungsplanung',
				icon: CarIcon,
				href: '#flotte',
				selected: true,
			},
			{
				label: 'Wartungstermine und Rechnungsprüfung',
				icon: ClipboardCheckIcon,
				href: '#wartung',
			},
			{ label: 'Start', icon: HouseLineIcon, href: '#start' },
			{
				label: 'Benutzer- und Berechtigungsverwaltung',
				icon: UsersIcon,
				items: [
					{
						label: 'Abrechnungseinstellungen für Unternehmenskunden',
						href: '#abrechnung',
					},
					{ label: 'Rollen', href: '#rollen' },
				],
			},
			{
				label: 'Abrechnungs- und Unternehmenseinstellungen verwalten',
				collapsible: false,
				items: [
					{
						label: 'Einstellungen',
						icon: GearIcon,
						href: '#einstellungen',
					},
				],
			},
		],
	},
	play: async ({ args, canvasElement, step, userEvent }) => {
		await canvasElement.ownerDocument.fonts.ready;
		const railElement = firstRail(canvasElement, args['aria-label']!);
		const rail = within(railElement);
		const longLabel = args.entries[0].label;
		const long = rail.getAllByRole(LINK, { name: longLabel })[0];
		const short = rail.getAllByRole(LINK, {
			name: args.entries[2].label,
		})[0];

		if (!isColumnWide(canvasElement)) {
			await step('a long label wraps and has no tooltip', () =>
				expectWrappedWithoutTooltip(canvasElement, long, short),
			);
			return;
		}

		await step('long labels do not widen the rail or wrap', async () => {
			await expect(boxOf(railElement)[2]).toBe(
				columnWidthOf(railElement),
			);
			await expect(railElement.scrollWidth).toBe(railElement.clientWidth);
			await expect(boxOf(long)[3]).toBe(boxOf(short)[3]);
		});

		await step(
			'a cut label is shown in full in a tooltip on hover',
			async () => {
				await userEvent.hover(long);
				const [tooltip] =
					await page(canvasElement).findAllByRole(TOOLTIP);
				await expect(tooltip).toHaveTextContent(longLabel);
				await userEvent.unhover(long);
				await userEvent.keyboard('{Escape}');
				await expect(openTooltips(canvasElement)).toHaveLength(0);
			},
		);

		await step('a label that fits gets no tooltip', async () => {
			short.focus();
			// let the focus update render before checking nothing opened
			await new Promise(requestAnimationFrame);
			await expect(openTooltips(canvasElement)).toHaveLength(0);
		});

		await step(
			'a cut label is shown in full on keyboard focus too',
			async () => {
				long.focus();
				const [tooltip] =
					await page(canvasElement).findAllByRole(TOOLTIP);
				await expect(tooltip).toHaveTextContent(longLabel);
				long.blur();
			},
		);
	},
};

/**
 * Japanese. From the tablet breakpoint up a label too long for its row is cut
 * with an ellipsis and shown in full in a tooltip. On a narrower screen it
 * wraps.
 */
export const LongCopyInJapanese: Story = {
	args: {
		'aria-label': 'メインナビゲーション',
		entries: [
			{
				label: 'ホーム',
				icon: HouseLineIcon,
				href: '#home',
				selected: true,
			},
			{
				label: '車両メンテナンスのスケジュール管理と請求書の確認',
				icon: ClipboardCheckIcon,
				href: '#maintenance',
			},
			{ label: '設定', icon: GearIcon, href: '#settei' },
			{
				label: 'ユーザーと権限の管理',
				icon: UsersIcon,
				items: [
					{
						label: '法人のお客様向けの請求設定と支払い方法',
						href: '#seikyuu-settei',
					},
					{ label: '請求書', href: '#seikyuusho' },
				],
			},
		],
	},
};

/**
 * Persian, set right to left. The rail mirrors: icons lead from the right, the
 * current page's bar is on the right, and a closed caret points left.
 */
export const RightToLeft: Story = {
	decorators: [
		(Story) => (
			<div dir="rtl">
				<Story />
			</div>
		),
	],
	args: {
		'aria-label': 'ناوبری اصلی',
		entries: [
			{
				label: 'خانه',
				icon: HouseLineIcon,
				href: '#home',
				selected: true,
			},
			{ label: 'نوبت‌ها', icon: ClipboardCheckIcon, href: '#bookings' },
			{ label: 'خودروها', icon: CarIcon, href: '#vehicles' },
			{
				label: 'گزارش‌ها',
				icon: ChartBarIcon,
				items: [
					{ label: 'هزینه‌ها', href: '#spend' },
					{ label: 'فاکتورها', href: '#invoices' },
				],
			},
			{
				label: 'تنظیمات',
				icon: GearIcon,
				open: false,
				items: [{ label: 'پروفایل', href: '#profile' }],
			},
		],
	},
};

/**
 * Items with no icon, in the icon-only rail. Each shows the first two
 * characters of its label where the icon would be, never a label cut short.
 * Two labels can start alike, as the last two here do, which is why every
 * item should have an icon if the rail can be shown this way.
 */
export const IconOnlyFallback: Story = {
	tags: ['!autodocs'],
	args: {
		type: 'iconOnly',
		entries: [
			{ label: 'Overview', href: '#overview', selected: true },
			{ label: 'Activity', href: '#activity' },
			{ label: 'Members', href: '#members' },
			{ label: 'Settings', href: '#settings' },
			{ label: 'Servicing', href: '#servicing' },
		],
	},
};

const NESTED_ICONS = [ReceiptIcon, GasPumpIcon, CarIcon, UsersIcon];

/**
 * The states of `Item States` in the icon-only rail, where a row's tint is
 * a square tile and a section header carries its caret in the corner.
 */
export const IconOnlyItemStates: Story = {
	tags: ['!autodocs'],
	args: {
		type: 'iconOnly',
		entries: ItemStates.args!.entries!.map((entry) => ({
			...entry,
			items: entry.items?.map((item, index) => ({
				...item,
				icon: item.icon ?? NESTED_ICONS[index % NESTED_ICONS.length],
			})),
		})),
	},
	play: ItemStates.play,
};

/**
 * The icon-only tooltip, held open by keyboard focus for the snapshot.
 */
export const IconOnlyTooltip: Story = {
	tags: ['!autodocs'],
	args: IconOnly.args,
	play: async ({ args, canvasElement }) => {
		const rail = within(firstRail(canvasElement, args['aria-label']!));
		rail.getAllByRole(LINK, { name: BOOKINGS })[0].focus();
		const [tooltip] = await page(canvasElement).findAllByRole(TOOLTIP);
		await expect(tooltip).toHaveTextContent(BOOKINGS);
	},
};

/**
 * A label cut by the expanded rail, with its tooltip held open by keyboard
 * focus for the snapshot. The tooltip opens beside the row, so the rows above
 * and below stay in view. On a narrow screen the label wraps and needs none.
 */
export const TruncatedLabelTooltip: Story = {
	tags: ['!autodocs'],
	args: {
		entries: [
			{ label: 'Start', icon: HouseLineIcon, href: '#start' },
			{
				label: 'Wartungstermine und Rechnungsprüfung für alle Fahrzeuge',
				icon: ClipboardCheckIcon,
				href: '#wartung',
			},
			{ label: 'Einstellungen', icon: GearIcon, href: '#einstellungen' },
		],
	},
	play: async ({ args, canvasElement }) => {
		const rail = within(firstRail(canvasElement, args['aria-label']!));
		const [short, long] = rail.getAllByRole(LINK);
		if (!isColumnWide(canvasElement)) {
			await expectWrappedWithoutTooltip(canvasElement, long, short);
			return;
		}
		long.focus();
		const [tooltip] = await page(canvasElement).findAllByRole(TOOLTIP);
		await expect(tooltip).toHaveTextContent('Wartungstermine');
	},
};

/**
 * Real keyboard focus on the current page: the ring is drawn inside the row,
 * over the tint and around the bar, so the rail never clips it.
 */
export const Focused: Story = {
	tags: ['!autodocs'],
	play: async ({ args, canvasElement, userEvent }) => {
		const rail = within(firstRail(canvasElement, args['aria-label']!));
		await userEvent.tab();
		await expect(rail.getAllByRole(LINK, { name: HOME })[0]).toHaveFocus();
	},
};

/**
 * More items than the shell is tall. The shell has a definite height here, so
 * the rail scrolls. The rows keep to the rail beside any scrollbar, and focus
 * brings a row into view without moving the rail sideways.
 */
export const Overflowing: Story = {
	tags: ['!autodocs', 'skip-themes'],
	args: {
		entries: [
			...ENTRIES.slice(0, 4),
			{ label: 'Drivers', icon: SteeringWheelIcon, href: '#drivers' },
			{ label: 'Suppliers', icon: StorefrontIcon, href: '#suppliers' },
			{ label: 'Approvals', icon: CheckCircleIcon, href: '#approvals' },
			{ label: 'Fuel', icon: GasPumpIcon, href: '#fuel' },
			{ label: 'Costs', icon: CurrencyDollarIcon, href: '#costs' },
			{ label: 'Preferences', icon: GearIcon, href: '#preferences' },
			{ label: 'Sign out', icon: SignOutIcon },
		],
	},
	render: ({ entries, onItemClick, ...args }) => (
		<Box display="flex" style={{ blockSize: '24rem' }}>
			<Box display="flex" flexShrink="0" style={columnStyle(args.type)}>
				<SideNav {...args}>
					<Entries entries={entries} onItemClick={onItemClick} />
				</SideNav>
			</Box>
		</Box>
	),
	play: async ({ args, canvasElement, step }) => {
		const railElement = firstRail(canvasElement, args['aria-label']!);
		const rail = within(railElement);

		await step(
			'the rail scrolls and every row ends at the same edge inside it',
			async () => {
				await expect(railElement.scrollHeight).toBeGreaterThan(
					railElement.clientHeight,
				);
				await expect(railElement.scrollWidth).toBe(
					railElement.clientWidth,
				);
				const ends = rowBoxesOf(railElement).map(
					([x, , width]) => x + width,
				);
				await expect(new Set(ends).size).toBe(1);
				await expect(ends[0]).toBeLessThan(
					boxOf(railElement)[0] + railElement.clientWidth,
				);
			},
		);

		await step(
			'focus scrolls a row into view, never sideways',
			async () => {
				const last = rail.getAllByRole('button', {
					name: 'Sign out',
				})[0];
				last.focus();
				await expect(railElement.scrollTop).toBeGreaterThan(0);
				await expect(railElement.scrollLeft).toBe(0);
				const [, railTop, , railHeight] = boxOf(railElement);
				const [, top, , height] = boxOf(last);
				await expect(top + height).toBeLessThanOrEqual(
					railTop + railHeight,
				);
				last.blur();
			},
		);
	},
};

/**
 * Behaviour coverage. Kept off the docs page but left in the sidebar, so you can
 * watch the steps run in the Interactions panel.
 */
export const InteractionTest: Story = {
	tags: ['!autodocs', 'skip-themes'],
	args: {
		entries: [
			...ENTRIES,
			{ label: 'Help', icon: WrenchIcon, href: '#help', disabled: true },
			{ label: 'Sign out', icon: UsersIcon },
		],
	},
	play: async ({ args, canvasElement, step, userEvent }) => {
		const rail = within(firstRail(canvasElement, args['aria-label']!));
		const reports = rail.getAllByRole('button', { name: REPORTS })[0];
		const settings = rail.getAllByRole('button', { name: 'Settings' })[0];
		const signOut = rail.getAllByRole('button', { name: 'Sign out' })[0];

		await step(
			'marks only the selected item as the current page',
			async () => {
				await expect(
					rail.getAllByRole(LINK, { name: HOME })[0],
				).toHaveAttribute('aria-current', 'page');
				await expect(
					rail.getAllByRole(LINK, { name: BOOKINGS })[0],
				).not.toHaveAttribute('aria-current');
			},
		);

		await step(
			'closes and reopens a section from the keyboard',
			async () => {
				reports.focus();
				await expect(reports).toHaveAttribute(EXPANDED, 'true');

				await userEvent.keyboard('{Enter}');
				await expect(reports).toHaveAttribute(EXPANDED, 'false');
				// The list slides shut before it leaves the page.
				await waitFor(() =>
					expect(
						rail.queryByRole(LINK, { name: 'Spend' }),
					).toBeNull(),
				);

				await userEvent.keyboard(' ');
				await expect(reports).toHaveAttribute(EXPANDED, 'true');
				await waitFor(() =>
					expect(
						rail.getAllByRole(LINK, { name: 'Spend' })[0],
					).toBeVisible(),
				);
				await expect(reports).toHaveFocus();
			},
		);

		await step(
			'opens a controlled section that starts closed',
			async () => {
				await expect(settings).toHaveAttribute(
					'aria-expanded',
					'false',
				);
				await expect(
					rail.queryByRole(LINK, { name: 'Profile' }),
				).toBeNull();

				await userEvent.click(settings);
				await expect(settings).toHaveAttribute(EXPANDED, 'true');
				await waitFor(() =>
					expect(
						rail.getAllByRole(LINK, { name: 'Profile' })[0],
					).toBeVisible(),
				);

				await userEvent.click(settings);
				await expect(settings).toHaveAttribute(
					'aria-expanded',
					'false',
				);
				// A browser skips the closing list at once, as it is inert;
				// the simulated Tab knows only `visibility`, which follows
				// once the list has slid shut.
				await waitFor(() =>
					expect(
						rail.queryByRole(LINK, { name: 'Profile' }),
					).toBeNull(),
				);
			},
		);

		await step(
			'moves through items with Tab, skipping closed sections and disabled items',
			async () => {
				reports.focus();
				await userEvent.tab();
				await expect(
					rail.getAllByRole(LINK, { name: 'Spend' })[0],
				).toHaveFocus();
				await userEvent.tab();
				await expect(
					rail.getAllByRole(LINK, { name: 'Invoices' })[0],
				).toHaveFocus();
				await userEvent.tab();
				await expect(settings).toHaveFocus();
				await userEvent.tab();
				await expect(signOut).toHaveFocus();
			},
		);

		await step(
			'leaves the arrow keys alone: it is navigation, not a menu',
			async () => {
				await userEvent.keyboard('{ArrowUp}{ArrowDown}');
				await expect(signOut).toHaveFocus();
			},
		);

		await step('activates a button item from the keyboard', async () => {
			await userEvent.keyboard('{Enter}');
			await expect(args.onItemClick).toHaveBeenCalledTimes(1);
		});

		await step(
			'tints an item on hover, but never a disabled one',
			async () => {
				const bookings = rail.getAllByRole(LINK, { name: BOOKINGS })[0];
				const help = rail.getAllByRole(LINK, { name: 'Help' })[0];
				const atRest = tintOf(bookings);

				// `data-hover` stands in for the pointer; see Item States.
				bookings.dataset.hover = '';
				help.dataset.hover = '';
				await waitFor(() => expect(tintOf(bookings)).not.toBe(atRest));
				await expect(tintOf(help)).toBe(atRest);

				delete bookings.dataset.hover;
				delete help.dataset.hover;
			},
		);

		await step(
			'mirrors a closed caret in a right-to-left rail',
			async () => {
				const railElement = firstRail(
					canvasElement,
					args['aria-label']!,
				);
				const caret = settings.lastElementChild!;
				await expect(settings).toHaveAttribute(EXPANDED, 'false');

				railElement.dir = 'rtl';
				await waitFor(() =>
					expect(getComputedStyle(caret).transform).toBe(
						'matrix(-1, 0, 0, 1, 0, 0)',
					),
				);
				railElement.removeAttribute('dir');
			},
		);
	},
};

/** Waits for every transition and animation in an element to finish. */
const settled = (element: HTMLElement) =>
	Promise.all(
		element
			.getAnimations({ subtree: true })
			.map(({ finished }) => finished),
	);

/** A box rounded to whole pixels, enough to catch any shift. */
const boxOf = (element: Element) => {
	const { x, y, width, height } = element.getBoundingClientRect();
	return [x, y, width, height].map((value) => Math.round(value));
};

/** The box of every row in a rail, shown or not. */
const rowBoxesOf = (railElement: HTMLElement) =>
	Array.from(railElement.querySelectorAll('a, button'), (row) => boxOf(row));

/** The width of the column the shell gives a rail. */
const columnWidthOf = (railElement: HTMLElement) =>
	boxOf(railElement.parentElement!)[2];

/**
 * The icon-only rail in the base theme: a 20 icon, its 12 of padding and the
 * rail's 8 either side, and the rail's 1 border.
 */
/** Story-only: the value of a theme token, read where it applies. */
const tokenValue = (element: Element, token: string) =>
	getComputedStyle(element)
		// A theme token is `var(--name)`, with no fallback.
		.getPropertyValue(token.slice('var('.length, -1))
		.trim();

interface AnimatedShellArgs extends StoryArgs {
	toggleLabel: string;
}

/**
 * Story-only: a shell that animates the rail's column when the layout
 * changes. It measures the column before and after the change, and animates
 * `grid-template-columns` between the two. Nothing moves for a reader who
 * has asked for less motion.
 */
const ColumnAnimatingShell = ({
	entries,
	onItemClick,
	toggleLabel,
	type,
	...args
}: AnimatedShellArgs) => {
	const [current, setCurrent] = useState(type);
	const shell = useRef<HTMLDivElement>(null);
	const column = useRef<HTMLDivElement>(null);
	const from = useRef<number | undefined>(undefined);
	const moving = useRef<Animation | undefined>(undefined);

	useLayoutEffect(() => {
		const start = from.current;
		from.current = undefined;
		// A switch back mid-way starts from where the column has got to.
		moving.current?.cancel();
		if (
			start === undefined ||
			!shell.current ||
			!column.current ||
			globalThis.matchMedia(REDUCED_MOTION).matches
		)
			return;
		const end = column.current.getBoundingClientRect().width;
		moving.current = shell.current.animate(
			{ gridTemplateColumns: [`${start}px 1fr`, `${end}px 1fr`] },
			{
				duration: Number.parseFloat(
					tokenValue(shell.current, vars.animation.duration.medium),
				),
				easing: tokenValue(
					shell.current,
					vars.animation.easing.standard,
				),
			},
		);
	}, [current]);

	const toggle = () => {
		from.current = column.current?.getBoundingClientRect().width;
		setCurrent(current === 'iconOnly' ? 'textIcon' : 'iconOnly');
	};

	return (
		<>
			<Box padding="2">
				<Button
					size="small"
					variant="secondary"
					withDoubleClicks
					onClick={toggle}
				>
					{toggleLabel}
				</Button>
			</Box>
			<div
				ref={shell}
				style={{
					display: 'grid',
					// The shell sizes the expanded column; the icon-only rail
					// sizes its own.
					gridTemplateColumns: `${columnStyle(current)?.inlineSize ?? 'auto'} 1fr`,
					minBlockSize: '30rem',
				}}
			>
				{/* Clipped to its track, so the rail never spills over the page while the column moves. */}
				<Box
					ref={column}
					display="flex"
					overflow="hidden"
					style={{ minInlineSize: 0 }}
				>
					<SideNav {...args} type={current}>
						<Entries entries={entries} onItemClick={onItemClick} />
					</SideNav>
				</Box>
				<Box backgroundColor="emphasisLight" padding="6">
					<Heading as="h2" size="h3">
						{currentLabelOf(entries)}
					</Heading>
				</Box>
			</div>
		</>
	);
};

/**
 * The shell's recipe for moving the rail's width when the layout changes. The
 * rail's labels fade in by themselves; the column is the shell's to animate.
 */
export const AnimatedShell: StoryObj<AnimatedShellArgs> = {
	args: { toggleLabel: TOGGLE_LABEL },
	render: (args) => <ColumnAnimatingShell {...args} />,
};

/** Story-only: every label in a list of entries, at any depth. */
const labelsOf = (entries: NavEntry[]): string[] =>
	entries.flatMap((entry) => [
		entry.label,
		...(entry.items ? labelsOf(entry.items) : []),
	]);

/**
 * The labels first drawn are simply there. After the layout changes they fade
 * in, and only they do; the shell animates its column. Under reduced motion
 * nothing moves.
 */
export const LayoutSwitchInteractionTest: StoryObj<AnimatedShellArgs> = {
	name: 'Interaction Test: layout switch',
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { chromatic: { disableSnapshot: true } },
	args: { toggleLabel: TOGGLE_LABEL },
	render: (args) => <ColumnAnimatingShell {...args} />,
	play: async ({ args, canvasElement, step, userEvent }) => {
		const reduced = globalThis.matchMedia(REDUCED_MOTION).matches;
		const toggle = within(canvasElement).getAllByRole('button', {
			name: args.toggleLabel,
		})[0];
		const railElement = firstRail(canvasElement, args['aria-label']!);
		const labelFades = () =>
			railElement
				.getAnimations({ subtree: true })
				.filter((animation) => animation instanceof CSSAnimation);
		const shellMoves = () =>
			railElement.parentElement!.parentElement!.getAnimations();

		await step('the first paint shows its labels at once', async () => {
			await expect(labelFades()).toHaveLength(0);
			await canvasElement.ownerDocument.fonts.ready;
		});

		await step('the icon-only rail fades nothing in', async () => {
			await userEvent.click(toggle);
			await expect(railElement).toHaveAttribute('data-type', 'iconOnly');
			await expect(labelFades()).toHaveLength(0);
			await expect(shellMoves()).toHaveLength(reduced ? 0 : 1);
			await Promise.all(shellMoves().map(({ finished }) => finished));
		});

		await step('expanded again, every label fades in', async () => {
			await userEvent.click(toggle);
			await expect(railElement).toHaveAttribute('data-type', 'textIcon');
			const fades = labelFades();
			await expect(
				fades
					.map(
						({ effect }) =>
							(effect as KeyframeEffect).target?.textContent,
					)
					.toSorted(),
			).toEqual(reduced ? [] : labelsOf(args.entries).toSorted());
			// Opacity alone, so no label moves.
			for (const fade of fades)
				await expect(
					(fade.effect as KeyframeEffect)
						.getKeyframes()
						.flatMap((frame) => Object.keys(frame))
						.filter(
							(key) =>
								![
									'composite',
									'computedOffset',
									'easing',
									'offset',
								].includes(key),
						),
				).toEqual(['opacity']);
			await expect(shellMoves()).toHaveLength(reduced ? 0 : 1);
			await Promise.all(
				[...fades, ...shellMoves()].map(({ finished }) => finished),
			);
			await expect(labelFades()).toHaveLength(0);
		});
	},
};

const WIDTH_ICON_ONLY = 61;

/**
 * Zero layout shift, as a test. Hovering, focusing, opening tooltips and
 * toggling sections never move the rail or any row in it. The expanded rail
 * fills its column and the icon-only rail keeps its own width. Switching
 * `type` changes inline sizes only: every row keeps its block position and
 * size.
 */
export const ZeroLayoutShift: StoryObj<StoryArgs & { toggleLabel: string }> = {
	tags: ['!autodocs', 'skip-themes'],
	args: { toggleLabel: TOGGLE_LABEL },
	render: function Render({
		entries,
		onItemClick,
		toggleLabel,
		type,
		...args
	}) {
		const [current, setCurrent] = useState(type);
		return (
			<>
				{/*
				 * The toggle sits above the shell, so the rail's width never
				 * changes the height of what holds it.
				 */}
				<Box padding="2">
					<Button
						size="small"
						variant="secondary"
						withDoubleClicks
						onClick={() =>
							setCurrent(
								current === 'iconOnly'
									? 'textIcon'
									: 'iconOnly',
							)
						}
					>
						{toggleLabel}
					</Button>
				</Box>
				<Shell
					type={current}
					nav={
						<SideNav {...args} type={current}>
							<Entries
								entries={entries}
								onItemClick={onItemClick}
							/>
						</SideNav>
					}
				/>
			</>
		);
	},
	play: async ({ args, canvasElement, step, userEvent }) => {
		await canvasElement.ownerDocument.fonts.ready;
		const canvas = within(canvasElement);
		const railElement = firstRail(canvasElement, args['aria-label']!);
		const rail = within(railElement);
		const home = rail.getAllByRole(LINK, { name: HOME })[0];
		const reports = rail.getAllByRole('button', { name: REPORTS })[0];
		const toggle = canvas.getAllByRole('button', {
			name: args.toggleLabel,
		})[0];

		const expectNothingMoved = async (
			railBox: number[],
			rowBoxes: number[][],
		) => {
			await expect(boxOf(railElement)).toEqual(railBox);
			await expect(rowBoxesOf(railElement)).toEqual(rowBoxes);
		};

		const driveStates = async () => {
			const railBox = boxOf(railElement);
			const rowBoxes = rowBoxesOf(railElement);

			// Hover, which also opens a tooltip in the icon-only rail.
			await userEvent.hover(home);
			await expectNothingMoved(railBox, rowBoxes);

			// Keyboard focus, two rows down.
			home.focus();
			await userEvent.tab();
			await userEvent.tab();
			await expectNothingMoved(railBox, rowBoxes);

			// Closing a section moves only what sits below it.
			await userEvent.click(reports);
			await expect(reports).toHaveAttribute(EXPANDED, 'false');
			await expect(boxOf(railElement)).toEqual(railBox);
			await expect(boxOf(home)).toEqual(rowBoxes[0]);

			// Opening it again puts every row back where it was, once it
			// has slid open.
			await userEvent.click(reports);
			await expect(reports).toHaveAttribute(EXPANDED, 'true');
			await settled(railElement);
			await expectNothingMoved(railBox, rowBoxes);

			await userEvent.unhover(reports);
			await userEvent.keyboard('{Escape}');
		};

		/** Block position and size only: what a change of width must leave alone. */
		const blockBoxes = () =>
			rowBoxesOf(railElement).map(([, y, , height]) => [y, height]);

		await step(
			'the expanded rail fills its column and nothing in it moves',
			async () => {
				await expect(boxOf(railElement)[2]).toBe(
					columnWidthOf(railElement),
				);
				await driveStates();
			},
		);

		const [x, y, width, height] = boxOf(railElement);
		const expandedBlockBoxes = blockBoxes();

		await step(
			'switching to icon-only changes inline sizes alone',
			async () => {
				await userEvent.click(toggle);
				await waitFor(() =>
					expect(boxOf(railElement)).toEqual([
						x,
						y,
						WIDTH_ICON_ONLY,
						height,
					]),
				);
				await expect(blockBoxes()).toEqual(expandedBlockBoxes);
			},
		);

		await step(
			'nothing in the icon-only rail moves, tooltips included',
			async () => {
				await driveStates();
				const railBox = boxOf(railElement);
				const rowBoxes = rowBoxesOf(railElement);
				home.focus();
				const [tooltip] =
					await page(canvasElement).findAllByRole(TOOLTIP);
				await expect(tooltip).toHaveTextContent(HOME);
				await expectNothingMoved(railBox, rowBoxes);
				home.blur();
			},
		);

		await step('switching back restores the expanded width', async () => {
			await userEvent.click(toggle);
			await waitFor(() =>
				expect(boxOf(railElement)).toEqual([x, y, width, height]),
			);
			await expect(blockBoxes()).toEqual(expandedBlockBoxes);
		});
	},
};

/** The clip that opens and closes the list a section header controls. */
const clipOf = (header: HTMLElement) =>
	header.ownerDocument.querySelector<HTMLElement>(
		`#${CSS.escape(header.getAttribute('aria-controls')!)}`,
	)!.parentElement!;

/** The properties an element is transitioning right now. */
const transitioning = (element: HTMLElement) =>
	element
		.getAnimations()
		.filter((animation) => animation instanceof CSSTransition)
		.map((animation) => (animation as CSSTransition).transitionProperty);

/** A DOM list as an array; the library types here carry no iterators. */
const listOf = <T,>(items: ArrayLike<T>) =>
	// eslint-disable-next-line unicorn/prefer-spread -- spread needs the dom.iterable lib this repo leaves out
	Array.from(items);

/** Every style rule for a class, with the media conditions it sits under. */
const rulesFor = (className: string) => {
	const found: { rule: CSSStyleRule; media: string[] }[] = [];
	const visit = (rules: CSSRuleList, media: string[]) => {
		for (const rule of listOf(rules)) {
			if (rule instanceof CSSStyleRule) {
				if (rule.selectorText.includes(`.${className}`))
					found.push({ rule, media });
			} else if (rule instanceof CSSGroupingRule) {
				visit(
					rule.cssRules,
					rule instanceof CSSMediaRule
						? [...media, rule.conditionText]
						: media,
				);
			}
		}
	};
	for (const sheet of listOf(document.styleSheets)) visit(sheet.cssRules, []);
	return found;
};

/**
 * A section slides open and shut: the rows below it move with the caret
 * instead of jumping, and nothing above it moves. A closed list leaves the Tab
 * order and the accessibility tree at once, and takes no room once shut.
 * Under reduced motion it opens and closes instantly.
 */
export const SectionMotionInteractionTest: Story = {
	name: 'Interaction Test: section motion',
	// Test fixture: drives the motion, shows nothing Standard does not
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { chromatic: { disableSnapshot: true } },
	play: async ({ args, canvasElement, step, userEvent }) => {
		await canvasElement.ownerDocument.fonts.ready;
		const railElement = firstRail(canvasElement, args['aria-label']!);
		const rail = within(railElement);
		const reports = rail.getAllByRole('button', { name: REPORTS })[0];
		const settings = rail.getAllByRole('button', { name: 'Settings' })[0];
		const vehicles = rail.getAllByRole(LINK, { name: 'Vehicles' })[0];
		const clip = clipOf(reports);
		const reduced = globalThis.matchMedia(REDUCED_MOTION).matches;

		await step('moves only where motion is welcome', async () => {
			// Both the closed and the open rules: the clip carries the
			// classes of both while open.
			const moving = listOf(clip.classList)
				.flatMap((className) => rulesFor(className))
				.filter(({ rule }) =>
					rule.style
						// The shorthand: its longhands read empty while it
						// holds a var().
						.getPropertyValue('transition')
						.includes('grid-template-rows'),
				);
			await expect(moving.length).toBeGreaterThan(0);
			for (const { media } of moving)
				await expect(media.join(' ')).toContain(
					'prefers-reduced-motion: no-preference',
				);
		});

		const header = boxOf(reports);
		const above = boxOf(vehicles);
		const below = boxOf(settings);
		const open = boxOf(clip);

		await step('closing slides the list shut', async () => {
			await userEvent.click(reports);
			await expect(reports).toHaveAttribute(EXPANDED, 'false');
			// Out of the Tab order and the accessibility tree at once, but
			// still drawn while it slides shut.
			await expect(clip).toHaveAttribute('inert');
			await expect(getComputedStyle(clip).visibility).toBe(
				reduced ? 'hidden' : 'visible',
			);
			await expect(transitioning(clip)).toEqual(
				reduced ? [] : expect.arrayContaining(['grid-template-rows']),
			);
			// Mid-way, nothing above the section has moved.
			await expect(boxOf(reports)).toEqual(header);
			await expect(boxOf(vehicles)).toEqual(above);

			await settled(clip);
			await expect(boxOf(clip)[3]).toBe(0);
			await expect(getComputedStyle(clip).visibility).toBe('hidden');
			await expect(rail.queryByRole(LINK, { name: 'Spend' })).toBeNull();
			await expect(boxOf(reports)).toEqual(header);
			await expect(boxOf(vehicles)).toEqual(above);
			await expect(boxOf(settings)[1]).toBe(below[1] - open[3]);
		});

		await step('opening slides it back to where it was', async () => {
			await userEvent.click(reports);
			await expect(reports).toHaveAttribute(EXPANDED, 'true');
			await expect(clip).not.toHaveAttribute('inert');
			// Visible from the start, so the rows are seen arriving.
			await expect(getComputedStyle(clip).visibility).toBe('visible');
			await expect(transitioning(clip)).toEqual(
				reduced ? [] : expect.arrayContaining(['grid-template-rows']),
			);
			await expect(boxOf(reports)).toEqual(header);
			await expect(boxOf(vehicles)).toEqual(above);

			await settled(clip);
			await expect(boxOf(reports)).toEqual(header);
			await expect(boxOf(vehicles)).toEqual(above);
			await expect(boxOf(clip)).toEqual(open);
			await expect(boxOf(settings)).toEqual(below);
			await expect(
				rail.getAllByRole(LINK, { name: 'Spend' })[0],
			).toBeVisible();
		});
	},
};
