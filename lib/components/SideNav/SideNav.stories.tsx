import {
	CarIcon,
	ChartBarIcon,
	ClipboardCheckIcon,
	GearIcon,
	HouseLineIcon,
	type IconType,
	ReceiptIcon,
	UsersIcon,
	WrenchIcon,
} from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { type MouseEventHandler, type ReactNode, useState } from 'react';
import { expect, fn, waitFor, within } from 'storybook/test';

import { Box } from '../Box/Box';

import { SideNav, type SideNavProps } from './SideNav';
import { SideNavItem } from './SideNavItem';
import { SideNavSection } from './SideNavSection';

const GUIDE = `
\`SideNav\` is the vertical navigation rail of an application shell. Compose it
from \`SideNavItem\` (one destination) and \`SideNavSection\` (a labelled,
collapsible group of items).

**The shell owns the width.** \`type="textIcon"\` draws icons with labels and fills
the column it is placed in: give it a grid track or a wrapper of the width you
want. \`type="iconOnly"\` draws icons alone and is exactly one icon and its padding
wide, so let the column follow it. Place it in a flex or grid shell, which
stretches it to full height. The rail stores nothing: read the preference (a
cookie, say) on the server and pass \`type\`, so the first paint is already the
right width.

**Give every item an icon** if the rail can be shown icon-only. The label is
always the accessible name; in the icon-only rail it is also shown in a tooltip
on hover and focus. A label too long for the expanded rail is cut short and
shown in full the same way.

**It is navigation, not a menu.** Every item stays in the Tab order and is
activated with Enter (links) or Enter and Space (buttons). A section header is a
disclosure button with \`aria-expanded\`. The current page carries
\`aria-current="page"\` and is marked by a bar as well as a tint.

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
 * Story-only: the column the stand-in shell gives the expanded rail, a quarter
 * of the canvas. SideNav carries no width of its own for that layout; the
 * icon-only rail sizes its column itself.
 */
const columnStyle = (type: SideNavProps['type']) =>
	type === 'iconOnly' ? undefined : { inlineSize: '25%' };

/**
 * A stand-in for the application shell: a row whose height comes from its
 * content column, with the rail stretched beside it in a column of its own.
 */
const Shell = ({
	nav,
	type,
	children,
}: {
	nav: ReactNode;
	type?: SideNavProps['type'];
	children?: ReactNode;
}) => (
	<Box display="flex">
		{nav ? (
			<Box display="flex" flexShrink="0" style={columnStyle(type)}>
				{nav}
			</Box>
		) : null}
		<Box flexGrow="1" backgroundColor="emphasisLight" paddingY="12">
			<Box paddingY="12">
				<Box paddingY="12">{children}</Box>
			</Box>
		</Box>
	</Box>
);

const HOME = 'Home';
const BOOKINGS = 'Bookings';
const REPORTS = 'Reports';
const TOOLTIP = 'tooltip';
const LINK = 'link';
const EXPANDED = 'aria-expanded';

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
	title: 'Components/SideNav',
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

/** Every tooltip now open, anywhere on the page. */
const openTooltips = (canvasElement: HTMLElement) =>
	page(canvasElement).queryAllByRole(TOOLTIP);

const tintOf = (element: HTMLElement) =>
	getComputedStyle(element).backgroundColor;

/** The first rail in the canvas: a decorator may draw the story more than once. */
const firstRail = (canvasElement: HTMLElement, name: string) =>
	within(canvasElement).getAllByRole('navigation', { name })[0];

/**
 * Icons with labels, filling the column the shell gives the rail. Items sit
 * directly in the rail or inside a section; the current page is tinted and
 * carries a bar on its leading edge.
 */
export const Standard: Story = {};

/**
 * Icons alone, one icon and its padding wide. Each label is still the item's
 * accessible name and appears in a tooltip on hover and on keyboard focus;
 * Escape dismisses it.
 * Section carets are not drawn, but headers still toggle and still report
 * `aria-expanded`.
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
 * A section is a disclosure: its header button shows and hides the list below
 * it. Left alone it keeps its own state and starts open. Pass `open` with
 * `onOpenChange` to control it, which is how "Closed to start" begins closed
 * here. `collapsible={false}` turns the header into a plain heading over items
 * that are always shown.
 */
export const Sections: Story = {
	args: {
		entries: [
			{
				label: 'Open by default',
				icon: ChartBarIcon,
				items: [
					{ label: 'Spend', href: '#spend' },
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
				icon: WrenchIcon,
				collapsible: false,
				items: [
					{ label: 'Servicing', href: '#servicing' },
					{ label: 'Repairs', href: '#repairs' },
				],
			},
		],
	},
};

/**
 * Item states at rest: default, selected (the current page) and disabled. An
 * item with an `href` is a link; without one it is a button. Disabled items
 * leave the Tab order.
 */
export const ItemStates: Story = {
	args: {
		entries: [
			{ label: 'Default link', icon: HouseLineIcon, href: '#default' },
			{
				label: 'Selected link',
				icon: ClipboardCheckIcon,
				href: '#selected',
				selected: true,
			},
			{ label: 'Default button', icon: WrenchIcon },
			{
				label: 'Disabled link',
				icon: CarIcon,
				href: '#disabled',
				disabled: true,
			},
			{ label: 'Disabled button', icon: GearIcon, disabled: true },
		],
	},
};

/**
 * The hover tint, shown on the second item. Pointer hover cannot be held for a
 * snapshot, so the story sets `data-hover`, which the shared hover selector
 * also answers to.
 */
export const Hovered: Story = {
	tags: ['!autodocs'],
	play: async ({ canvasElement }) => {
		// Every rail: a decorator may draw the story once per theme.
		for (const link of within(canvasElement).getAllByRole(LINK, {
			name: BOOKINGS,
		})) {
			link.dataset.hover = '';
		}
	},
};

/** The keyboard focus ring, drawn inside the row so the rail never clips it. */
export const Focused: Story = {
	tags: ['!autodocs'],
	play: async ({ args, canvasElement, userEvent }) => {
		const rail = within(firstRail(canvasElement, args['aria-label']!));
		rail.getAllByRole(LINK, { name: HOME })[0].focus();
		await userEvent.tab();
		await expect(
			rail.getAllByRole(LINK, { name: BOOKINGS })[0],
		).toHaveFocus();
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
				await expect(
					rail.queryByRole(LINK, { name: 'Spend' }),
				).toBeNull();

				await userEvent.keyboard(' ');
				await expect(reports).toHaveAttribute(EXPANDED, 'true');
				await expect(
					rail.getAllByRole(LINK, { name: 'Spend' })[0],
				).toBeVisible();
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
				await expect(
					rail.getAllByRole(LINK, { name: 'Profile' })[0],
				).toBeVisible();

				await userEvent.click(settings);
				await expect(settings).toHaveAttribute(
					'aria-expanded',
					'false',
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

				// `data-hover` stands in for the pointer; see the Hovered story.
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

/** The icon-only rail in the base theme: a 20 icon, 12 + 8 padding either side. */
const WIDTH_ICON_ONLY = 60;

/**
 * Zero layout shift, as a test. Hovering, focusing, opening tooltips and
 * toggling sections never move the rail or any row in it. The expanded rail
 * fills its column and the icon-only rail keeps its own width. Switching
 * `type` changes inline sizes only: every row keeps its block position and
 * size.
 */
export const ZeroLayoutShift: StoryObj<StoryArgs & { toggleLabel: string }> = {
	tags: ['!autodocs', 'skip-themes'],
	args: { toggleLabel: 'Toggle navigation width' },
	render: function Render({
		entries,
		onItemClick,
		toggleLabel,
		type,
		...args
	}) {
		const [current, setCurrent] = useState(type);
		return (
			<Shell
				type={current}
				nav={
					<SideNav {...args} type={current}>
						<Entries entries={entries} onItemClick={onItemClick} />
					</SideNav>
				}
			>
				{/*
				 * The toggle never wraps. On a narrow screen a wrapping label
				 * would change the shell's height with the rail's width, and
				 * the rail is as tall as its shell.
				 */}
				<Box textWrap="nowrap">
					<button
						type="button"
						onClick={() =>
							setCurrent(
								current === 'iconOnly'
									? 'textIcon'
									: 'iconOnly',
							)
						}
					>
						{toggleLabel}
					</button>
				</Box>
			</Shell>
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

			// Opening it again puts every row back where it was.
			await userEvent.click(reports);
			await expect(reports).toHaveAttribute(EXPANDED, 'true');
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

/**
 * More items than the shell is tall. The shell has a definite height here, so
 * the rail scrolls. The rows fill the rail beside any scrollbar, and focus
 * brings a row into view without moving the rail sideways.
 */
export const Overflowing: Story = {
	tags: ['!autodocs', 'skip-themes'],
	args: {
		entries: [
			...ENTRIES.slice(0, 4),
			{ label: 'Drivers', icon: UsersIcon, href: '#drivers' },
			{ label: 'Suppliers', icon: WrenchIcon, href: '#suppliers' },
			{
				label: 'Approvals',
				icon: ClipboardCheckIcon,
				href: '#approvals',
			},
			{ label: 'Fuel', icon: CarIcon, href: '#fuel' },
			{ label: 'Costs', icon: ChartBarIcon, href: '#costs' },
			{ label: 'Preferences', icon: GearIcon, href: '#preferences' },
			{ label: 'Sign out', icon: UsersIcon },
		],
	},
	render: ({ entries, onItemClick, ...args }) => (
		<Box position="relative">
			<Box
				position="absolute"
				display="flex"
				height="full"
				style={columnStyle(args.type)}
			>
				<SideNav {...args}>
					<Entries entries={entries} onItemClick={onItemClick} />
				</SideNav>
			</Box>
			<Shell nav={null} />
		</Box>
	),
	play: async ({ args, canvasElement, step }) => {
		const railElement = firstRail(canvasElement, args['aria-label']!);
		const rail = within(railElement);

		await step('the rail scrolls and every row fills it', async () => {
			await expect(railElement.scrollHeight).toBeGreaterThan(
				railElement.clientHeight,
			);
			await expect(railElement.scrollWidth).toBe(railElement.clientWidth);
			for (const box of rowBoxesOf(railElement)) {
				await expect(box[2]).toBe(railElement.clientWidth);
			}
		});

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
 * Long and non-Latin copy. Labels never wrap and never widen the rail: one too
 * long for the row is cut with an ellipsis, stays whole for assistive
 * technology, and is shown in full in a tooltip on hover and focus.
 */
export const LongCopy: Story = {
	tags: ['skip-themes'],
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
				label: '車両メンテナンスのスケジュール管理と請求書の確認',
				icon: ClipboardCheckIcon,
				href: '#maintenance',
			},
			{ label: '設定', icon: GearIcon, href: '#settei' },
			{
				label: 'Benutzer- und Berechtigungsverwaltung',
				icon: UsersIcon,
				items: [
					{
						label: 'Abrechnungseinstellungen für Unternehmenskunden',
						href: '#abrechnung',
					},
					{ label: '請求書', href: '#seikyuusho' },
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
