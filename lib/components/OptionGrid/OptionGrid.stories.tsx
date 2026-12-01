import {
	AirConditionerIcon,
	BracketsCurlyIcon,
	CarWindshieldIcon,
	FileXlsIcon,
	PencilSimpleIcon,
	PlugsConnectedIcon,
	WrenchIcon,
	TyreIcon,
} from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { I18nProvider } from 'react-aria';
import type { Selection } from 'react-aria-components';
import {
	expect,
	fn,
	getAllByRole,
	within,
	userEvent,
	waitFor,
} from 'storybook/test';

import { Badge } from '../Badge/Badge';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { FlexInline } from '../Flex/FlexInline';
import { FlexStack } from '../Flex/FlexStack';
import { Icon, type IconEl } from '../Icon';

import { OptionGrid, type OptionItem } from './OptionGrid';

const serviceSchedule: OptionItem[] = [
	{
		label: '100,00km / 60 months',
		name: '100km/60',
	},
	{
		label: '110,000km / 66 months',
		name: '110km/66',
	},
	{
		label: '120,000km / 72 months',
		name: '120km/72',
	},
	{
		label: '130,000km / 78 months',
		name: '130km/78',
		disabled: true,
	},
	{
		label: '140,000km / 84 months',
		name: '140km/84',
	},
	{
		label: '150,000km / 90 months',
		name: '150km/90',
	},
	{
		label: '160,000km / 96 months',
		name: '160km/96',
	},
	{
		label: '170,000km / 104 months',
		name: '170km/102',
		disabled: true,
	},
	{
		label: '180,000km / 110 months',
		name: '180km/110',
		disabled: true,
	},
	{
		label: '190,000km / 116 months',
		name: '190km/116',
	},
];

const serviceTasks: OptionItem[] = [
	{
		label: 'Re-gas Air-conditioning',
		icon: AirConditionerIcon,
		name: 'regas-aircon',
	},
	{
		label: 'Front Windscreen Replacement',
		icon: CarWindshieldIcon,
		name: 'front-windscreen',
	},
	{
		label: 'Roadworthy Inspection',
		icon: WrenchIcon,
		name: 'roadworthy',
	},
	{
		label: 'Wheel Alignment',
		icon: TyreIcon,
		name: 'wheel-alignment',
	},
];

const alphaOptions: OptionItem[] = [
	{
		label: 'Option A',
		name: 'a',
		description: 'This is description A',
	},
	{
		label: 'Option B',
		name: 'b',
		description: 'This is description B',
	},
	{
		label: 'Option C',
		name: 'c',
		description: 'This is description C',
	},
];

const meta: Meta<typeof OptionGrid> = {
	title: 'Forms & Input Fields/Option Grid',
	tags: [],
	component: OptionGrid,
	args: {
		label: 'Select car servicing options',
		items: serviceTasks,
		columns: '2',
		indicator: 'checkbox',
		selectionMode: 'multiple',
		onSelectionChange: fn(),
		isLoading: false,
		testId: 'demo-option-grid',
	},
};

export default meta;
type Story = StoryObj<typeof OptionGrid>;

export const Simple: Story = {
	args: {
		label: 'Select options',
		items: alphaOptions,
		indicator: 'checkbox',
	},
	play: async ({ args, canvasElement, step }) => {
		const contentOptions = args.items;
		const canvas = within(canvasElement);
		const ARIA_SELECTED = 'aria-selected';

		// add a small pause, because react-aria init :(
		await new Promise((resolve) => setTimeout(resolve, 25));
		const listbox = canvas.getAllByRole('listbox')[0];
		const options = getAllByRole(listbox, 'option');

		await step('Group renders label and attributes', async () => {
			await expect(listbox).toHaveAccessibleName(`${args.label}`);
			await expect(listbox).toHaveAttribute('data-testid', args.testId);
		});

		await step('Options render label and description', async () => {
			for (const [idx, option] of options.entries()) {
				const content = contentOptions[idx];
				await expect(option).toHaveTextContent(content.label);
				await expect(option).toHaveTextContent(
					content.description ?? '',
				);
				await expect(option).toHaveAttribute('data-key', content.name);
			}
		});
		await step('Selected states and onChange event', async () => {
			for (const idx of [0, 2]) {
				const option = options[idx];
				await userEvent.click(option);
				await expect(args.onSelectionChange).toHaveBeenCalled();
				await expect(option).toHaveAttribute(ARIA_SELECTED, 'true');
			}

			await expect(options[1]).toHaveAttribute(ARIA_SELECTED, 'false');
		});

		await step('Keyboard interaction', async () => {
			await userEvent.keyboard(
				'[ArrowLeft][ArrowLeft][Enter][ArrowRight][ArrowRight][Enter]',
			);
			await expect(args.onSelectionChange).toHaveBeenCalled();
			await expect(options[0]).toHaveAttribute(ARIA_SELECTED, 'false');
			await expect(options[2]).toHaveAttribute(ARIA_SELECTED, 'false');
		});
	},
};

/** Uncontrolled with custom icons */
export const UncontrolledWithIcons: Story = {
	args: {
		items: serviceTasks,
	},
};

/**
 * Example of a controlled instance using an empty Set, logs selection to console. Indicator set to `radio`.
 * This example also demostrates disabling of options.
 *
 * ```jsx
 * import type { Selection } from 'react-aria-components';
 * ...
 *
 * const [selectedItems, setSelectedItems] = useState<Selection>(new Set());
 *
 * return (
 *		<OptionGrid
 *			...
 *			selectedKeys={selectedItems}
 *			onSelectionChange={setSelectedItems}
 *			...
 *		/>
 * );
 * ```
 */
export const SingleSelectionControlled: Story = {
	args: {
		label: 'Select a scheduled service',
		items: serviceSchedule,
		selectionMode: 'single',
		indicator: 'radio',
	},
	render: (args) => {
		const [selectedItems, setSelectedItems] = useState<Selection>(
			new Set([serviceSchedule[0].name]),
		);

		const handleChange = (items: Selection) => {
			setSelectedItems(items);
			console.info('Storybook OptionGrid: Selected item =', ...items);
		};

		return (
			<OptionGrid
				{...args}
				selectedKeys={selectedItems}
				onSelectionChange={handleChange}
			/>
		);
	},
};

/* -------------------------------------------------------------------------
 * Tag and media
 * ---------------------------------------------------------------------- */

/**
 * A stand-in for a photo: a small landscape that is wider than it is tall, so
 * the crop to a square shows. It is kept in the file so no story waits on the
 * network.
 */
const photo = (sky: string, land: string) =>
	`data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 64"><rect width="96" height="64" fill="${sky}"/><circle cx="62" cy="20" r="8" fill="white" fill-opacity="0.9"/><path d="M0 64V46l24-18 18 13 14-9 40 26v6z" fill="${land}"/></svg>`,
	)}`;

/**
 * An icon as media: centred on an outlined tile that fills the media box. The
 * tile has no fill of its own, so it sits on the hover fill of an option and
 * on the fill of a disabled one alike.
 */
const iconTile = (icon: IconEl) => (
	<Box
		alignItems="center"
		borderColor="default"
		borderRadius="sm"
		borderWidth="1"
		display="flex"
		height="full"
		justifyContent="center"
		width="full"
	>
		<Icon icon={icon} size="medium" />
	</Box>
);

const importOptions: OptionItem[] = [
	{
		name: 'spreadsheet',
		label: 'Upload a spreadsheet',
		description: 'One row for each vehicle',
	},
	{
		name: 'telematics',
		label: 'Connect telematics',
		description: 'Vehicles arrive from your provider',
	},
	{
		name: 'manual',
		label: 'Add vehicles by hand',
		description: 'Type in each vehicle yourself',
	},
	{
		name: 'api',
		label: 'Use the API',
		description: 'For your own systems',
		disabled: true,
	},
];

type Tags = Record<string, OptionItem['tag']>;
type Media = Record<string, OptionItem['media']>;

// One tag leads: a string becomes a `Badge`. The others are plain text, which
// informs without competing, stays readable on the hover fill and takes the
// disabled colour with its option.
const importTags: Tags = {
	spreadsheet: 'Recommended',
	manual: <span>Small fleets</span>,
	api: <span>Coming soon</span>,
};

const importIcons: Media = {
	spreadsheet: iconTile(FileXlsIcon),
	telematics: iconTile(PlugsConnectedIcon),
	manual: iconTile(PencilSimpleIcon),
	api: iconTile(BracketsCurlyIcon),
};

const importPhotos: Media = {
	spreadsheet: <img src={photo('lightsteelblue', 'steelblue')} alt="" />,
	telematics: <img src={photo('powderblue', 'cadetblue')} alt="" />,
	manual: <img src={photo('wheat', 'darkkhaki')} alt="" />,
	api: <img src={photo('gainsboro', 'slategray')} alt="" />,
};

const withTags = (items: OptionItem[], tags: Tags = importTags) =>
	items.map((item): OptionItem => ({ ...item, tag: tags[item.name] }));

const withMedia = (items: OptionItem[], media: Media = importPhotos) =>
	items.map((item): OptionItem => ({ ...item, media: media[item.name] }));

const IMPORT_LABEL = 'Choose how to add your vehicles';

// The build target does not down-level NodeList iteration, so spreading one
// fails typecheck.
const allWithin = <T extends Element = HTMLElement>(
	root: Element,
	selector: string,
	// eslint-disable-next-line unicorn/prefer-spread
) => Array.from(root.querySelectorAll<T>(selector));

/** The line that holds a tag. Only an option with a tag has one. */
const TAG_SLOT = '[slot="label"] > div';
const slotOf = (option: HTMLElement) => allWithin(option, TAG_SLOT)[0];

/** The tag of an option, if it has one, and the height of its label. */
const tagOf = (option: HTMLElement) =>
	allWithin(option, '[slot="label"] > div > *')[0];
const labelHeight = (option: HTMLElement) =>
	allWithin(option, '[slot="label"]')[0].getBoundingClientRect().height;

const boxOf = (element: Element) => {
	const { x, y, width, height } = element.getBoundingClientRect();
	return { x, y, width, height };
};

/**
 * The height of the label's own text. The label element also holds the tag
 * line of an option with a tag, so that line is taken off.
 */
const labelTextHeight = (option: HTMLElement) => {
	const slot = slotOf(option);
	return labelHeight(option) - (slot ? boxOf(slot).height : 0);
};

/**
 * Waits until React Aria has rendered the listbox with all its options, and
 * returns it.
 */
const renderedListbox = async (canvasElement: HTMLElement, count: number) => {
	const [listbox] = await within(canvasElement).findAllByRole('listbox');
	await waitFor(() =>
		expect(getAllByRole(listbox, 'option')).toHaveLength(count),
	);
	return listbox;
};

/**
 * An option can carry a `tag`: a small or standard `Badge`, or a string or
 * number that is shown as a neutral `Badge`. The tag has its own line above
 * the label. While any option has a tag every option keeps room for one, so
 * options are the same height with and without a tag, and an option without
 * one keeps its copy centred. The tag is read out as part of the option's
 * name.
 *
 * Let one tag lead. Here the recommended option takes a `Badge` and the
 * others take plain text, which stays readable when an option is hovered and
 * fades with a disabled one.
 */
export const WithTag: Story = {
	args: {
		label: IMPORT_LABEL,
		items: withTags(importOptions),
		selectionMode: 'single',
		indicator: 'radio',
		defaultSelectedKeys: ['spreadsheet'],
	},
};

/**
 * An option can carry `media`: an image, illustration or icon in a fixed
 * square box before the label. An `img` fills the box and is cropped to it, so
 * nothing moves when the image arrives. Media is decorative: it is hidden from
 * assistive technology and cannot be focused or pressed. It fades with a
 * disabled option.
 */
export const WithMedia: Story = {
	args: {
		label: IMPORT_LABEL,
		items: withMedia(importOptions),
		selectionMode: 'single',
		indicator: 'radio',
		defaultSelectedKeys: ['spreadsheet'],
	},
};

/**
 * Tag and media together, as a list of choices: one column, no indicator, and
 * the border alone marks the selected option. The media here is an icon on a
 * tile: the tile fills the media box and the icon keeps its usual size, so it
 * sits beside the label without outweighing it.
 */
export const WithTagAndMedia: Story = {
	args: {
		label: IMPORT_LABEL,
		items: withMedia(withTags(importOptions), importIcons),
		columns: '1',
		selectionMode: 'single',
		indicator: 'none',
		defaultSelectedKeys: ['spreadsheet'],
	},
	render: (args) => (
		<Box maxWidth="small">
			<OptionGrid {...args} />
		</Box>
	),
};

export const TagAndMediaInteractionTest: Story = {
	name: 'Interaction Test: tag and media',
	// Out of the visual run: With Tag and With Media already show the look,
	// and this play function checks names, focus and selection.
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { chromatic: { disableSnapshot: true } },
	args: {
		label: IMPORT_LABEL,
		items: withMedia(withTags(importOptions), {
			...importPhotos,
			// Something focusable, to show that media is inert
			manual: <a href="#media">{importIcons.manual}</a>,
			api: (
				<picture>
					<img src={photo('gainsboro', 'slategray')} alt="" />
				</picture>
			),
		}),
		selectionMode: 'single',
		indicator: 'radio',
	},
	play: async ({ args, canvasElement, step }) => {
		const ARIA_SELECTED = 'aria-selected';

		const listbox = await renderedListbox(canvasElement, args.items.length);
		const options = getAllByRole(listbox, 'option');
		const [spreadsheet, telematics, manual, api] = options;

		await step('The tag is part of the name of its option', async () => {
			await expect(spreadsheet).toHaveAccessibleName(
				'Recommended Upload a spreadsheet',
			);
			await expect(manual).toHaveAccessibleName(
				'Small fleets Add vehicles by hand',
			);
			await expect(telematics).toHaveAccessibleName('Connect telematics');
			await expect(spreadsheet).toHaveAccessibleDescription(
				'One row for each vehicle',
			);
		});

		await step('Media is hidden from assistive technology', async () => {
			for (const option of options) {
				const media = allWithin(option, 'img, svg');
				await expect(media).toHaveLength(1);
				const box = media[0].closest('[inert]');
				await expect(box).not.toBe(null);
				await expect(box).toHaveAttribute('aria-hidden', 'true');
			}
		});

		await step('An image fills its fixed box', async () => {
			const images = allWithin<HTMLImageElement>(listbox, 'img');
			await expect(images).toHaveLength(3);
			await Promise.all(images.map((image) => image.decode()));
			for (const image of images) {
				const box = image.closest('[inert]')!;
				await expect(boxOf(image)).toEqual(boxOf(box));
				await expect(box.clientWidth).toBe(box.clientHeight);
			}
		});

		await step('Nothing in the media can take focus', async () => {
			const focusable = allWithin(
				listbox,
				'a, button, input, select, textarea, [tabindex], [contenteditable]',
			).filter((element) => element.getAttribute('role') !== 'option');
			await expect(focusable).toHaveLength(1);
			const [link] = focusable;
			await expect(link.closest('[inert]')).not.toBe(null);
			link.focus();
			await expect(link).not.toHaveFocus();
		});

		await step('Pressing the tag selects its option', async () => {
			await userEvent.click(within(spreadsheet).getByText('Recommended'));
			await expect(args.onSelectionChange).toHaveBeenCalledTimes(1);
			await expect(spreadsheet).toHaveAttribute(ARIA_SELECTED, 'true');
		});

		await step('Pressing the media selects its option', async () => {
			await userEvent.click(allWithin(telematics, 'img')[0]);
			await expect(telematics).toHaveAttribute(ARIA_SELECTED, 'true');
			await expect(spreadsheet).toHaveAttribute(ARIA_SELECTED, 'false');
		});

		await step('Arrow keys and Space select an option', async () => {
			await userEvent.keyboard('[ArrowRight][Space]');
			await expect(manual).toHaveFocus();
			await expect(manual).toHaveAttribute(ARIA_SELECTED, 'true');
		});

		await step('A disabled option with a tag stays disabled', async () => {
			await expect(api).toHaveAttribute('aria-disabled', 'true');
			await userEvent.click(within(api).getByText('Coming soon'));
			await expect(api).toHaveAttribute(ARIA_SELECTED, 'false');
			await expect(manual).toHaveAttribute(ARIA_SELECTED, 'true');
		});
	},
};

/* -------------------------------------------------------------------------
 * Zero layout shift
 * ---------------------------------------------------------------------- */

const movedTags: Tags = {
	telematics: 'New',
};

// The same options have a tag as in `importTags`: only the tags change
const longerTags: Tags = {
	spreadsheet: (
		<Badge label="Recommended for a fleet of more than fifty vehicles" />
	),
	manual: 1250,
	// Taller than the slot on purpose: it is clipped, the option does not grow
	api: <Badge label="Coming soon" size="large" />,
};

const unloadedPhotos: Media = {
	spreadsheet: <img alt="" />,
	telematics: <img alt="" />,
	manual: <img alt="" />,
	api: <img alt="" />,
};

/**
 * The states the grid is driven through. Each holds the label of the control
 * that selects it and the items it shows. The first view of a group is the
 * one the others are measured against.
 */
const VIEWS = {
	plain: { control: 'No tag, no media', items: importOptions },
	unloaded: {
		control: 'Media not loaded',
		items: withMedia(importOptions, unloadedPhotos),
	},
	photos: { control: 'Media loaded', items: withMedia(importOptions) },
	icons: {
		control: 'Icons as media',
		items: withMedia(importOptions, importIcons),
	},
	tags: { control: 'Some tags', items: withTags(importOptions) },
	movedTags: {
		control: 'A tag on another option',
		items: withTags(importOptions, movedTags),
	},
	longerTags: {
		control: 'Longer and oversized tags',
		items: withTags(importOptions, longerTags),
	},
	tagsUnloaded: {
		control: 'Tags, media not loaded',
		items: withMedia(withTags(importOptions), unloadedPhotos),
	},
	tagsPhotos: {
		control: 'Tags and media',
		items: withMedia(withTags(importOptions)),
	},
} as const satisfies Record<string, { control: string; items: OptionItem[] }>;

type View = keyof typeof VIEWS;
const VIEW_ORDER = Object.keys(VIEWS) as View[];

/**
 * Views where the grid and every option hold still against each other:
 * without a tag, and with one.
 */
const OPTION_GROUPS: View[][] = [
	['plain', 'unloaded', 'photos', 'icons'],
	['tags', 'movedTags', 'longerTags', 'tagsUnloaded', 'tagsPhotos'],
];

/**
 * Views where the label and description hold still as well: media loading,
 * and tags changing or growing on the options that have one.
 */
const COPY_GROUPS: View[][] = [
	['unloaded', 'photos'],
	['tags', 'longerTags'],
	['tagsUnloaded', 'tagsPhotos'],
];

const SwitchableGrid = (args: React.ComponentProps<typeof OptionGrid>) => {
	const [view, setView] = useState<View>('plain');

	return (
		<FlexStack gap="4">
			<FlexInline gap="2">
				{VIEW_ORDER.map((name) => (
					<Button
						key={name}
						size="small"
						variant={name === view ? 'primary' : 'secondary'}
						withDoubleClicks
						onClick={() => setView(name)}
					>
						{VIEWS[name].control}
					</Button>
				))}
			</FlexInline>
			<OptionGrid {...args} items={VIEWS[view].items} />
		</FlexStack>
	);
};

/**
 * No option moves or changes size when media arrives, or when a tag comes,
 * goes, changes or grows. Media is held to a fixed square. A tag is held to a
 * line of fixed height, and every option keeps room for that line as soon as
 * one option has a tag. The copy holds still too while media loads and while
 * a tag changes. An option without a tag centres its copy in the room it
 * keeps, so its label moves by half a line when that option gains or loses
 * its own tag. An option is also the same size with and without media while
 * its copy fits. Pick a view to see it.
 *
 * The room arrives with the first tag, so a grid that goes from no tag at all
 * to its first tag does grow once. Where tags arrive after the first render,
 * give one option a tag from the start.
 */
export const ZeroLayoutShift: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: {
		// Colour contrast inside the controls belongs to `Button` and the
		// theme, not to this component.
		a11y: {
			config: {
				rules: [
					{
						id: 'color-contrast',
						selector: ':not(button, button *)',
					},
				],
			},
		},
		// Out of the visual run: a fixture with nine controls, whose looks
		// With Tag, With Media and Long Copy already show.
		chromatic: { disableSnapshot: true },
	},
	args: {
		label: IMPORT_LABEL,
		columns: '2',
		selectionMode: 'single',
		indicator: 'radio',
	},
	render: (args) => <SwitchableGrid {...args} />,
	play: async ({ canvasElement, step }) => {
		await document.fonts.ready;
		const listbox = await renderedListbox(
			canvasElement,
			importOptions.length,
		);

		const canvas = within(canvasElement);
		const root = listbox.parentElement as HTMLElement;
		const optionBoxes = () =>
			[root, listbox, ...getAllByRole(listbox, 'option')].map((element) =>
				boxOf(element),
			);
		const copyBoxes = () =>
			allWithin(listbox, '[slot="label"], [slot="description"]').map(
				(element) => boxOf(element),
			);
		const show = async (view: View) => {
			await userEvent.click(
				canvas.getAllByRole('button', {
					name: VIEWS[view].control,
				})[0],
			);
			// The view is on screen: its tags and its media, no more
			const items: OptionItem[] = VIEWS[view].items;
			await expect(allWithin(listbox, TAG_SLOT)).toHaveLength(
				items.filter(({ tag }) => tag).length,
			);
			await expect(allWithin(listbox, 'img, svg')).toHaveLength(
				items.filter(({ media }) => media).length,
			);
			await Promise.all(
				allWithin<HTMLImageElement>(listbox, 'img')
					.filter((image) => image.getAttribute('src'))
					.map((image) => image.decode()),
			);
		};
		const holdsStill = async (
			[resting, ...views]: View[],
			measure: () => ReturnType<typeof boxOf>[],
			what: string,
		) => {
			await show(resting);
			const restingBoxes = measure();
			await expect(restingBoxes.length).toBeGreaterThan(4);

			for (const view of views) {
				await step(
					`${what}: ${VIEWS[resting].control} to ${VIEWS[view].control}`,
					async () => {
						await show(view);
						await expect(listbox.isConnected).toBe(true);
						await expect(measure()).toEqual(restingBoxes);
					},
				);
			}
		};

		for (const group of OPTION_GROUPS)
			await holdsStill(group, optionBoxes, 'no option moves');
		for (const group of COPY_GROUPS)
			await holdsStill(group, copyBoxes, 'no copy moves');

		await step(
			'rows are equal in height with and without a tag',
			async () => {
				await show('movedTags');
				// Rows of the grid, each with the heights of its options and
				// whether one of them has a tag
				const rows = new Map<
					number,
					{ heights: number[]; tagged: boolean }
				>();
				for (const option of getAllByRole(listbox, 'option')) {
					const { y, height } = boxOf(option);
					const row = rows.get(y) ?? { heights: [], tagged: false };
					row.heights.push(height);
					row.tagged ||= allWithin(option, TAG_SLOT).length > 0;
					rows.set(y, row);
				}
				const all = [...rows.values()];
				// A row where no option has a tag is as tall as a row with one
				await expect(all.some(({ tagged }) => tagged)).toBe(true);
				await expect(all.some(({ tagged }) => !tagged)).toBe(true);
				await expect(
					new Set(all.flatMap(({ heights }) => heights)).size,
				).toBe(1);
			},
		);

		await step(
			'an option without a tag keeps its copy centred',
			async () => {
				await show('tags');
				const untagged = getAllByRole(listbox, 'option').find(
					(option) => allWithin(option, TAG_SLOT).length === 0,
				)!;
				const option = boxOf(untagged);
				const label = boxOf(allWithin(untagged, '[slot="label"]')[0]);
				const description = boxOf(
					allWithin(untagged, '[slot="description"]')[0],
				);
				const above = label.y - option.y;
				const below =
					option.y +
					option.height -
					(description.y + description.height);
				await expect(Math.abs(above - below)).toBeLessThanOrEqual(1);
			},
		);

		await step('nothing moves: hover, focus and selection', async () => {
			await show('tagsPhotos');
			const restingBoxes = [...optionBoxes(), ...copyBoxes()];
			const options = getAllByRole(listbox, 'option');
			await userEvent.hover(options[0]);
			await expect([...optionBoxes(), ...copyBoxes()]).toEqual(
				restingBoxes,
			);
			await userEvent.click(options[0]);
			await expect(options[0]).toHaveAttribute('aria-selected', 'true');
			await expect([...optionBoxes(), ...copyBoxes()]).toEqual(
				restingBoxes,
			);
			await userEvent.keyboard('[ArrowRight][Space]');
			await expect(options[1]).toHaveAttribute('aria-selected', 'true');
			await expect([...optionBoxes(), ...copyBoxes()]).toEqual(
				restingBoxes,
			);
		});
	},
};

/* -------------------------------------------------------------------------
 * Long copy
 * ---------------------------------------------------------------------- */

const longCopyOptions: OptionItem[] = [
	{
		name: 'de',
		label: 'Fahrzeugdaten aus einer Tabellenkalkulation hochladen',
		description:
			'Eine Zeile pro Fahrzeug, einschließlich Kennzeichen und Fahrzeug-Identifizierungsnummer',
		tag: (
			<Badge label="Empfohlen für Fuhrparks mit mehr als fünfzig Fahrzeugen" />
		),
		media: iconTile(FileXlsIcon),
	},
	{
		name: 'de-word',
		// Soft hyphens say where this word may break
		label: 'Kraftfahrzeug\u00ADhaftpflicht\u00ADversicherungs\u00ADnachweis',
		description: 'Versicherungsbestätigung',
		tag: 12_500,
		media: iconTile(PlugsConnectedIcon),
	},
	{
		name: 'ja',
		label: 'スプレッドシートから車両データをアップロードする',
		description:
			'車両ごとに1行を使い、ナンバープレートと車台番号を必ず含めてください',
		tag: <span>五十台を超える大規模なフリートにおすすめの方法です</span>,
		media: iconTile(PencilSimpleIcon),
	},
	{
		name: 'ja-short',
		label: '手動で追加する',
		description: '小規模なフリート向け',
		media: iconTile(PencilSimpleIcon),
	},
];

/**
 * German and Japanese copy in narrow options, in the German locale. The label
 * and description wrap inside their option, and a long single word breaks
 * instead of pushing out of it. Give such a word soft hyphens and it breaks
 * where they are, with a hyphen. A tag wider than its option is cut short with
 * an ellipsis, whether it is a `Badge` or text in an element of your own. A
 * number is written the way the locale writes it.
 */
export const LongCopy: Story = {
	args: {
		label: 'Fahrzeuge hinzufügen',
		items: longCopyOptions,
		columns: '3',
		selectionMode: 'single',
		indicator: 'radio',
	},
	render: (args) => (
		<I18nProvider locale="de-DE">
			<Box maxWidth="small">
				<OptionGrid {...args} />
			</Box>
		</I18nProvider>
	),
	play: async ({ canvasElement, step }) => {
		await document.fonts.ready;
		const listbox = await renderedListbox(
			canvasElement,
			longCopyOptions.length,
		);
		const options = getAllByRole(listbox, 'option');
		const [german, germanWord, japanese, japaneseShort] = options;

		await step('No copy pushes out of its option', async () => {
			for (const option of options) {
				const { left, right } = option.getBoundingClientRect();
				// No box inside the option reaches past it, and no text
				// reaches past its box, apart from a tag that is cut short
				const cut = tagOf(option);
				const parts = [option, ...allWithin(option, '*')].filter(
					(part) => part !== cut,
				);
				for (const part of parts) {
					const box = part.getBoundingClientRect();
					await expect(Math.floor(box.left)).toBeGreaterThanOrEqual(
						Math.floor(left),
					);
					await expect(Math.ceil(box.right)).toBeLessThanOrEqual(
						Math.ceil(right),
					);
					if (part instanceof HTMLElement)
						await expect(part.scrollWidth).toBeLessThanOrEqual(
							part.clientWidth + 1,
						);
				}
			}
		});

		await step('Long labels wrap, a long word breaks', async () => {
			const twoLines = labelTextHeight(japaneseShort) * 2 - 1;
			await expect(labelTextHeight(german)).toBeGreaterThanOrEqual(
				twoLines,
			);
			await expect(labelTextHeight(germanWord)).toBeGreaterThanOrEqual(
				twoLines,
			);
			await expect(labelTextHeight(japanese)).toBeGreaterThanOrEqual(
				twoLines,
			);
		});

		await step('A tag wider than its option is cut short', async () => {
			for (const option of [german, japanese]) {
				const tag = tagOf(option);
				await expect(tag.scrollWidth).toBeGreaterThan(tag.clientWidth);
				await expect(getComputedStyle(tag).textOverflow).toBe(
					'ellipsis',
				);
			}
		});

		await step('A number is written for the locale', async () => {
			await expect(tagOf(germanWord)).toHaveTextContent('12.500');
		});
	},
};

/* -------------------------------------------------------------------------
 * Narrow options
 * ---------------------------------------------------------------------- */

/**
 * Four columns in a container as wide as a small phone give options too
 * narrow for a tag: it could show only a few letters. The tag is not painted,
 * keeps its line and stays in the option's name. The same grid at full width
 * shows it.
 */
export const NarrowOptionsInteractionTest: Story = {
	name: 'Interaction Test: narrow options',
	// Out of the visual run: this play function checks what is painted and
	// what is named, and With Tag already shows the look.
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { chromatic: { disableSnapshot: true } },
	args: {
		label: IMPORT_LABEL,
		items: withTags(importOptions),
		columns: '4',
		selectionMode: 'single',
		indicator: 'radio',
	},
	render: (args) => (
		<FlexStack gap="6">
			{/* A fixed width, not a token: the content width of a 320px
			    phone, where four columns leave options too narrow for a tag */}
			<div style={{ inlineSize: '288px' }}>
				<OptionGrid {...args} />
			</div>
			<OptionGrid {...args} columns="1" />
		</FlexStack>
	),
	play: async ({ canvasElement, step }) => {
		await document.fonts.ready;
		const listboxes = await within(canvasElement).findAllByRole('listbox');
		await waitFor(() =>
			expect(getAllByRole(listboxes[1], 'option')).toHaveLength(
				importOptions.length,
			),
		);
		const [narrow, wide] = listboxes.map(
			(listbox) => getAllByRole(listbox, 'option')[0],
		);

		await step('A narrow option does not paint its tag', async () => {
			await expect(getComputedStyle(slotOf(narrow)).opacity).toBe('0');
			await expect(getComputedStyle(slotOf(wide)).opacity).toBe('1');
		});

		await step(
			'The tag keeps its line and its place in the name',
			async () => {
				await expect(boxOf(slotOf(narrow)).height).toBe(
					boxOf(slotOf(wide)).height,
				);
				await expect(narrow).toHaveAccessibleName(
					'Recommended Upload a spreadsheet',
				);
			},
		);

		await step('The label stays inside its option', async () => {
			const option = narrow.getBoundingClientRect();
			const label = allWithin(narrow, '[slot="label"]')[0];
			const box = label.getBoundingClientRect();
			await expect(Math.ceil(box.right)).toBeLessThanOrEqual(
				Math.ceil(option.right),
			);
			await expect(label.scrollWidth).toBeLessThanOrEqual(
				label.clientWidth + 1,
			);
		});
	},
};
