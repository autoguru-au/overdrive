import {
	AirConditionerIcon,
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
import { Icon } from '../Icon';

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
 * A stand-in for a photo: an image that is wider than it is tall, kept in the
 * file so no story waits on the network.
 */
const photo = (tone: string) =>
	`data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 64"><rect width="96" height="64" fill="${tone}"/><circle cx="30" cy="38" r="16" fill="white" fill-opacity="0.6"/></svg>`,
	)}`;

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
		description: 'Suits a small fleet',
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

const importTags: Tags = {
	spreadsheet: <Badge label="Recommended" colour="green" />,
	manual: 'Slower',
	api: <Badge label="Coming soon" colour="blue" look="inverted" />,
};

const importIcons: Media = {
	spreadsheet: <Icon icon={FileXlsIcon} size="100%" />,
	telematics: <Icon icon={PlugsConnectedIcon} size="100%" />,
	manual: <Icon icon={PencilSimpleIcon} size="100%" />,
};

const importPhotos: Media = {
	spreadsheet: <img src={photo('seagreen')} alt="" />,
	telematics: <img src={photo('steelblue')} alt="" />,
	manual: <img src={photo('slategray')} alt="" />,
	api: <img src={photo('silver')} alt="" />,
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

const BADGE = '[data-od-component="badge"]';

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
 * the label. While any option has a tag every option reserves that line, so
 * options are the same height with and without a tag.
 * The tag is read out as part of the option's name.
 */
export const WithTag: Story = {
	args: {
		label: IMPORT_LABEL,
		items: withTags(importOptions),
		selectionMode: 'single',
		indicator: 'radio',
	},
};

/**
 * An option can carry `media`: an image, illustration or icon in a fixed
 * square box before the label. An `img` fills the box and is cropped to it, so
 * nothing moves when the image arrives. Media is decorative: it is hidden from
 * assistive technology and cannot be focused or pressed.
 */
export const WithMedia: Story = {
	args: {
		label: IMPORT_LABEL,
		items: withMedia(importOptions),
		selectionMode: 'single',
		indicator: 'radio',
	},
};

/** Tag and media together, in one column with no indicator. */
export const WithTagAndMedia: Story = {
	args: {
		label: IMPORT_LABEL,
		items: withMedia(withTags(importOptions), importIcons),
		columns: '1',
		selectionMode: 'single',
		indicator: 'none',
	},
};

export const TagAndMediaInteractionTest: Story = {
	name: 'Interaction Test: tag and media',
	tags: ['test', '!autodocs', 'skip-themes'],
	args: {
		label: IMPORT_LABEL,
		items: withMedia(withTags(importOptions), {
			...importPhotos,
			// Something focusable, to show that media is inert
			manual: <a href="#media">{importIcons.manual}</a>,
			api: (
				<picture>
					<img src={photo('silver')} alt="" />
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
				'Slower Add vehicles by hand',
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
	telematics: <Badge label="New" colour="yellow" />,
};

const longerTags: Tags = {
	spreadsheet: (
		<Badge
			label="Recommended for a fleet of more than fifty vehicles"
			colour="green"
		/>
	),
	telematics: <Badge label="New" colour="yellow" />,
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
 * and tags coming, going and changing.
 */
const COPY_GROUPS: View[][] = [
	['unloaded', 'photos'],
	['tags', 'movedTags', 'longerTags'],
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
 * Nothing moves when media arrives, or when a tag comes, goes, changes or
 * grows: the grid, every option and the copy in it keep the same box. Media
 * is held to a fixed square. A tag is held to a line of fixed height, and
 * every option reserves that line as soon as one option has a tag. An option
 * is also the same size with and without media while its copy fits. Pick a
 * view to see it.
 *
 * The reserved line arrives with the first tag, so a grid that goes from no
 * tag at all to its first tag does grow once. Where tags arrive after the
 * first render, give one option a tag from the start.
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
		chromatic: { viewports: [1024] },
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
			await expect(allWithin(listbox, BADGE)).toHaveLength(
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
					row.tagged ||= allWithin(option, BADGE).length > 0;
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
			<Badge
				label="Empfohlen für Fuhrparks mit mehr als fünfzig Fahrzeugen"
				colour="green"
			/>
		),
		media: <Icon icon={FileXlsIcon} size="100%" />,
	},
	{
		name: 'de-word',
		label: 'Kraftfahrzeughaftpflichtversicherungsnachweis',
		description: 'Versicherungsbestätigung',
		tag: 12_500,
		media: <Icon icon={PlugsConnectedIcon} size="100%" />,
	},
	{
		name: 'ja',
		label: 'スプレッドシートから車両データをアップロードする',
		description:
			'車両ごとに1行を使い、ナンバープレートと車台番号を必ず含めてください',
		tag: <span>五十台を超える大規模なフリートにおすすめの方法です</span>,
		media: <Icon icon={PencilSimpleIcon} size="100%" />,
	},
	{
		name: 'ja-short',
		label: '手動で追加する',
		description: '小規模なフリート向け',
		media: <Icon icon={PencilSimpleIcon} size="100%" />,
	},
];

/**
 * German and Japanese copy in narrow options, in the German locale. The label
 * and description wrap inside their option, and a long single word breaks
 * instead of pushing out of it. A tag wider than its option is cut short with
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
			const oneLine = labelHeight(japaneseShort);
			await expect(labelHeight(german)).toBeGreaterThan(oneLine);
			await expect(labelHeight(germanWord)).toBeGreaterThan(oneLine);
			await expect(labelHeight(japanese)).toBeGreaterThan(oneLine);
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
