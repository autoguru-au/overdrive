import { CarIcon, MagnifyingGlassIcon } from '@autoguru/icons';
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import React, { type SVGAttributes, useState } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { FlexInline } from '../Flex/FlexInline';
import { Icon } from '../Icon/Icon';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

import {
	EmptyState,
	type EmptyStateHeadingLevel,
	type EmptyStateProps,
} from './EmptyState';

const GUIDE = `
\`EmptyState\` stands in for content that is not there — a list with no items
yet, a search with no results, a panel waiting on its first upload. It says what
is empty, why, and what to do about it.

**Every word is yours.** The component holds no copy: \`heading\`,
\`description\` and the labels of the \`actions\` all arrive through props, so
they can be translated.

**Reserve the space.** An empty state usually replaces content of a known size.
Give it that size and the page does not move when one gives way to the other:
pass a \`className\` that sets \`min-block-size\`, or place it in a flex or grid
container that already has that size and stretches its items, as both do by
default. It fills the space and centres itself. A plain block container, or one
that aligns its items to the start or the centre, does not stretch it: use
\`className\` there.

**The heading is a real heading.** Set \`headingLevel\` to the level that
follows the heading above it on the page. It changes the element, not the look.

**Media is decorative unless you name it.** The media slot is a fixed square
per \`size\`, hidden from assistive technology, so keep links and controls out
of it. Pass an element carrying \`aria-label\`, \`aria-labelledby\` or a
non-empty \`alt\` and it is exposed instead. An \`<img>\` or \`<svg>\` passed
directly is fitted to the square; an \`Icon\` is centred at its own size.

**Announce it when it arrives.** An empty state that appears in answer to
something the user did, such as a search, is a status message. Render it inside
a live region that is already on the page so assistive technology reads it out.
`;

const INLINE_RADIO = 'inline-radio';
const ROOT_SELECTOR = '[data-od-component="empty-state"]';
const HEADING_LEVELS: EmptyStateHeadingLevel[] = ['h2', 'h3', 'h4'];

const ADD_VEHICLE_LABEL = 'Add a vehicle';
const IMPORT_LABEL = 'Import from a file';
const ILLUSTRATION_LABEL = 'An empty in-tray';
const UPLOAD_LABEL_DE = 'Daten hochladen';
const UPLOAD_LABEL_JA = 'アップロード';

const onAction = fn();

/**
 * A wide image and a tall one, to show that the media box holds its size, and
 * holds the image, whatever the intrinsic size of what loads into it.
 */
const WIDE_IMAGE_SRC =
	"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='300' viewBox='0 0 600 300'%3E%3Crect width='600' height='300' rx='24' fill='lightgray'/%3E%3Ccircle cx='300' cy='150' r='90' fill='gray'/%3E%3C/svg%3E";
const TALL_IMAGE_SRC =
	"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='600' viewBox='0 0 300 600'%3E%3Crect width='300' height='600' rx='24' fill='lightgray'/%3E%3Ccircle cx='150' cy='300' r='90' fill='gray'/%3E%3C/svg%3E";

/** A stand-in for a product illustration, drawn in the current text colour. */
const Illustration = (props: SVGAttributes<SVGSVGElement>) => (
	<svg fill="none" viewBox="0 0 96 96" {...props}>
		<path
			d="M20 36h56l8 24v16a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V60l8-24Z"
			fill="currentColor"
			opacity="0.12"
		/>
		<path
			d="M12 60h20a4 4 0 0 1 4 4 12 12 0 0 0 24 0 4 4 0 0 1 4-4h20M20 36h56l8 24v16a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V60l8-24ZM36 22v-6M48 24V12M60 22v-6"
			stroke="currentColor"
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth="2"
		/>
	</svg>
);

const meta = {
	title: 'Content/EmptyState',
	component: EmptyState,
	tags: ['new'],
	parameters: {
		a11y: {
			// Everything here must pass axe. Only colour contrast is waived,
			// and only inside the actions: those are the consumer's
			// `Button`s, whose colours belong to `Button` and the theme.
			// This list replaces the preview's, which under Chromatic waives
			// `landmark-unique`: a story here that exposes a landmark has to
			// render once (`skip-themes`), as `ZeroLayoutShift` does.
			config: {
				rules: [
					{
						id: 'color-contrast',
						selector: ':not(button, button *)',
					},
				],
			},
			test: 'error',
		},
		docs: {
			description: { component: GUIDE },
		},
	},
	args: {
		heading: 'No vehicles yet',
		description:
			'Vehicles you add to your fleet appear here, with their service history and costs.',
		media: CarIcon,
		actions: <Button variant="primary">{ADD_VEHICLE_LABEL}</Button>,
	},
	argTypes: {
		headingLevel: { control: INLINE_RADIO, options: HEADING_LEVELS },
		size: { control: INLINE_RADIO, options: ['standard', 'compact'] },
		media: { control: false },
		actions: { control: false },
		className: { table: { disable: true } },
		testId: { table: { disable: true } },
	},
} satisfies Meta<typeof EmptyState>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The full set: media, heading, description and an action. The icon element
 * is passed straight to `media`, so it fills the media box.
 */
export const Standard: Story = {};

/**
 * `compact` steps the type, the media box and the spacing down for a card, a
 * table body or a side panel. The action steps down with it — that is the
 * consumer's choice, made on the `Button`.
 */
export const Compact: Story = {
	args: {
		size: 'compact',
		actions: (
			<Button size="small" variant="primary">
				{ADD_VEHICLE_LABEL}
			</Button>
		),
	},
};

/** Only `heading` is required. Everything else is left out, not left blank. */
export const HeadingOnly: Story = {
	args: {
		description: undefined,
		media: undefined,
		actions: undefined,
	},
};

/**
 * An Overdrive `Icon` keeps the size it is given and is centred in the media
 * box, for a quieter empty state.
 */
export const WithIcon: Story = {
	args: {
		heading: 'No results',
		description: 'Try a different registration, driver or supplier.',
		media: <Icon icon={MagnifyingGlassIcon} size="large" />,
		actions: undefined,
	},
};

/**
 * An `<img>` or `<svg>` is fitted to the media box and keeps its
 * proportions. With no accessible name it is decorative, so assistive
 * technology skips it.
 */
export const WithIllustration: Story = {
	args: {
		media: <Illustration />,
	},
};

/**
 * Media that carries meaning takes a name from the consumer. The slot is then
 * left in the accessibility tree.
 */
export const LabelledMedia: Story = {
	tags: ['test'],
	args: {
		media: <Illustration aria-label={ILLUSTRATION_LABEL} role="img" />,
	},
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);

		await step('the named media is exposed as an image', async () => {
			const image = canvas.getAllByRole('img', {
				name: ILLUSTRATION_LABEL,
			})[0];

			await expect(image).toBeVisible();
			await expect(image.parentElement).not.toHaveAttribute(
				'aria-hidden',
			);
		});
	},
};

/** More than one action sits in a centred row, which wraps when it must. */
export const MultipleActions: Story = {
	args: {
		actions: (
			<>
				<Button variant="primary">{ADD_VEHICLE_LABEL}</Button>
				<Button variant="secondary">{IMPORT_LABEL}</Button>
			</>
		),
	},
};

/**
 * `headingLevel` sets the element so the empty state fits the page's outline.
 * All three look the same.
 */
export const HeadingLevels: Story = {
	tags: ['test'],
	args: {
		size: 'compact',
		media: undefined,
		actions: undefined,
	},
	render: (args) => (
		<Stack dividers space="2">
			{HEADING_LEVELS.map((headingLevel) => (
				<EmptyState
					{...args}
					headingLevel={headingLevel}
					key={headingLevel}
				/>
			))}
		</Stack>
	),
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);

		await step('each level renders its own heading element', async () => {
			for (const headingLevel of HEADING_LEVELS) {
				const heading = canvas.getAllByRole('heading', {
					level: Number(headingLevel.charAt(1)),
				})[0];

				await expect(heading).toHaveTextContent(args.heading as string);
			}
		});
	},
};

/** Asserts that nothing is wider than the empty state it sits in. */
const expectNoInlineOverflow = async (canvasElement: HTMLElement) => {
	const root = canvasElement.querySelector<HTMLElement>(ROOT_SELECTOR);
	await expect(root).not.toBeNull();

	const { left, right } = root!.getBoundingClientRect();

	// eslint-disable-next-line unicorn/prefer-spread -- the TypeScript `lib` here has no `dom.iterable`, so a NodeList cannot be spread.
	for (const element of Array.from(root!.querySelectorAll('*'))) {
		const box = element.getBoundingClientRect();
		// Nothing is drawn for a box with no area, and it reports no place.
		if (box.width === 0 && box.height === 0) continue;

		// Sub-pixel layout lands a fraction either side of the edge.
		await expect(box.left).toBeGreaterThanOrEqual(left - 1);
		await expect(box.right).toBeLessThanOrEqual(right + 1);
	}
};

/**
 * Puts the story in a card-width box — the `small` content width less a
 * `12` gutter each side from the tablet breakpoint up, the full width below
 * it — so long copy has to wrap whatever the viewport.
 */
const inNarrowBox: Decorator = (Story) => (
	<Box maxWidth="small" paddingX={['none', '12']}>
		<Story />
	</Box>
);

/**
 * German sets long compound words. They break inside the empty state rather
 * than widen it, here in a narrow box and down to the narrowest viewport.
 */
export const LongCopyGerman: Story = {
	tags: ['test'],
	decorators: [inNarrowBox],
	args: {
		heading: 'Noch keine Fahrzeugwartungsverlaufsaufzeichnungen vorhanden',
		description:
			'Sobald Sie Wartungsrechnungen, Kraftstoffabrechnungen oder Telematikdaten hochladen, erscheinen die Kostenstellenzuordnungen und Fahrzeugverfügbarkeitsübersichten hier.',
		actions: <Button variant="primary">{UPLOAD_LABEL_DE}</Button>,
	},
	play: async ({ canvasElement, step }) => {
		await step('long words wrap inside the empty state', async () => {
			await expectNoInlineOverflow(canvasElement);
		});
	},
};

/**
 * Japanese has no spaces to break on. Lines still break between characters
 * and stay inside the empty state.
 */
export const LongCopyJapanese: Story = {
	tags: ['test'],
	decorators: [inNarrowBox],
	args: {
		heading: '車両の整備履歴はまだ登録されていません',
		description:
			'整備請求書、燃料明細、テレマティクスのデータをアップロードすると、車両ごとの費用と稼働状況がここに表示されます。',
		actions: <Button variant="primary">{UPLOAD_LABEL_JA}</Button>,
	},
	play: async ({ canvasElement, step }) => {
		await step('lines break inside the empty state', async () => {
			await expectNoInlineOverflow(canvasElement);
		});
	},
};

/**
 * The component's contract, checked in a real browser: a real heading at the
 * given level, decorative media kept out of the accessibility tree, and an
 * action the keyboard can reach and fire.
 */
export const InteractionTest: Story = {
	tags: ['test', '!autodocs'],
	args: {
		headingLevel: 'h3',
		actions: (
			<Button onClick={onAction} variant="primary">
				{ADD_VEHICLE_LABEL}
			</Button>
		),
	},
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const root = canvasElement.querySelector<HTMLElement>(ROOT_SELECTOR);
		onAction.mockClear();

		await step('renders a real heading at the given level', async () => {
			const heading = canvas.getAllByRole('heading', { level: 3 })[0];

			await expect(heading).toHaveTextContent(args.heading as string);
			await expect(heading.tagName).toBe('H3');
		});

		await step('renders the description as a paragraph', async () => {
			const description = canvas.getAllByText(
				args.description as string,
			)[0];

			await expect(description.tagName).toBe('P');
		});

		await step(
			'hides decorative media from assistive technology',
			async () => {
				const media = root?.firstElementChild;

				await expect(media).toHaveAttribute('aria-hidden', 'true');
				await expect(media?.querySelector('svg')).not.toBeNull();
			},
		);

		await step('the action is reached and fired by keyboard', async () => {
			const action = canvas.getAllByRole('button', {
				name: ADD_VEHICLE_LABEL,
			})[0];

			await userEvent.tab();
			await expect(action).toHaveFocus();

			await userEvent.keyboard('{Enter}');
			await expect(onAction).toHaveBeenCalledOnce();
		});
	},
};

/* -------------------------------------------------------------------------
 * Zero layout shift
 * ---------------------------------------------------------------------- */

const PANEL_LABEL = 'Vehicles';
const LOADING_LABEL = 'Loading vehicles';

/** What the panel shows, in the order the test drives it. */
const VIEWS = {
	loading: 'Show loading',
	icon: 'Empty, with a centred icon',
	filling: 'Empty, with an icon that fills the box',
	imagePending: 'Empty, image not loaded',
	imageWide: 'Empty, wide image loaded',
	imageTall: 'Empty, tall image loaded',
} as const;

type View = keyof typeof VIEWS;

const VIEW_ORDER = Object.keys(VIEWS) as View[];

const MEDIA: Record<Exclude<View, 'loading'>, EmptyStateProps['media']> = {
	icon: <Icon icon={CarIcon} size="large" />,
	filling: CarIcon,
	imagePending: <img alt="" />,
	imageWide: <img alt="" src={WIDE_IMAGE_SRC} />,
	imageTall: <img alt="" src={TALL_IMAGE_SRC} />,
};

/**
 * A panel that reserves the block size of its loaded content, then shows a
 * loading line or an empty state inside it.
 *
 * A consumer reserves that size with `min-block-size` in their own stylesheet.
 * The story has no stylesheet of its own, so it builds the same height from
 * space tokens: the first child of the flex row is a strut four steps of
 * `space-12` tall, and the empty state stretches beside it.
 */
const ReservedPanel = (args: EmptyStateProps) => {
	const [view, setView] = useState<View>('loading');

	return (
		<Stack space="4">
			<Box
				aria-label={PANEL_LABEL}
				borderColor="default"
				borderRadius="md"
				borderStyle="solid"
				borderWidth="1"
				display="flex"
				role="region"
			>
				<Box aria-hidden paddingY="12">
					<Box paddingY="12" />
				</Box>
				{view === 'loading' ? (
					<Box
						alignItems="center"
						display="flex"
						flexGrow="1"
						justifyContent="center"
					>
						<Text color="secondary">{LOADING_LABEL}</Text>
					</Box>
				) : (
					<EmptyState {...args} media={MEDIA[view]} />
				)}
			</Box>
			{/* Below the panel, so nothing the controls do can move it. */}
			<FlexInline gap="2">
				{VIEW_ORDER.map((name) => (
					<Button
						key={name}
						onClick={() => setView(name)}
						size="small"
						withDoubleClicks
						variant={name === view ? 'primary' : 'secondary'}
					>
						{VIEWS[name]}
					</Button>
				))}
			</FlexInline>
		</Stack>
	);
};

/** The box an element occupies, as plain numbers that compare by value. */
const boxOf = (element: Element) => {
	const { x, y, width, height } = element.getBoundingClientRect();
	return { x, y, width, height };
};

/**
 * A regression guard, not a usage example. The panel reserves the block size
 * of its content; the test swaps a loading line for an empty state, then swaps
 * what the media slot holds — an `Icon` at its own size, an icon that fills the
 * box, an image that has not loaded, then a wide one and a tall one that have —
 * and asserts that the panel, the empty state, its media box and its heading
 * never move, and that the media stays inside its box.
 *
 * It renders once rather than once per theme, because the geometry is read
 * off a single panel, and at the wide Chromatic viewport only: the strut
 * reserves a fixed height, which the copy outgrows once a narrow viewport
 * wraps it over more lines.
 */
export const ZeroLayoutShift: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: {
		chromatic: { viewports: [1024] },
	},
	render: (args) => <ReservedPanel {...args} />,
	play: async ({ canvasElement, step }) => {
		await document.fonts.ready;

		const canvas = within(canvasElement);
		const panel = canvas.getAllByRole('region', { name: PANEL_LABEL })[0];
		const show = async (view: View) => {
			await userEvent.click(
				canvas.getAllByRole('button', { name: VIEWS[view] })[0],
			);
		};

		const reserved = boxOf(panel);
		let rootBox: ReturnType<typeof boxOf> | undefined;
		let mediaBox: ReturnType<typeof boxOf> | undefined;
		let headingBox: ReturnType<typeof boxOf> | undefined;

		await step('the empty state fills the reserved space', async () => {
			await show('icon');
			// The heading's weight is first asked for now.
			await document.fonts.ready;

			const root = panel.querySelector<HTMLElement>(ROOT_SELECTOR)!;
			const first = root.firstElementChild!.getBoundingClientRect();
			const last = root.lastElementChild!.getBoundingClientRect();
			const { top, bottom } = root.getBoundingClientRect();

			await expect(boxOf(panel)).toEqual(reserved);
			// The root stretches to the panel, less its one-pixel borders.
			await expect(
				Math.abs(bottom - top - (reserved.height - 2)),
			).toBeLessThan(1);
			// And centres its content: equal space above and below, to
			// within the pixel sub-pixel layout can cost.
			await expect(
				Math.abs(first.top - top - (bottom - last.bottom)),
			).toBeLessThan(1);
		});

		for (const view of VIEW_ORDER.filter((name) => name !== 'loading')) {
			await step(`nothing moves: ${VIEWS[view]}`, async () => {
				await show(view);

				const root = panel.querySelector<HTMLElement>(ROOT_SELECTOR)!;
				const media = root.firstElementChild!;
				const heading = within(root).getAllByRole('heading')[0];

				const image = media.querySelector('img');
				if (image?.getAttribute('src')) {
					await waitFor(() =>
						expect(image.naturalWidth).toBeGreaterThan(0),
					);
				}

				rootBox ??= boxOf(root);
				mediaBox ??= boxOf(media);
				headingBox ??= boxOf(heading);

				await expect(boxOf(panel)).toEqual(reserved);
				await expect(boxOf(root)).toEqual(rootBox);
				await expect(boxOf(media)).toEqual(mediaBox);
				await expect(boxOf(heading)).toEqual(headingBox);

				// What the slot holds stays inside it, so it cannot paint
				// over the heading.
				const held = boxOf(media.firstElementChild!);
				await expect(held.x).toBeGreaterThanOrEqual(mediaBox.x);
				await expect(held.y).toBeGreaterThanOrEqual(mediaBox.y);
				await expect(held.x + held.width).toBeLessThanOrEqual(
					mediaBox.x + mediaBox.width,
				);
				await expect(held.y + held.height).toBeLessThanOrEqual(
					mediaBox.y + mediaBox.height,
				);
			});
		}

		await step('going back to loading keeps the panel still', async () => {
			await show('loading');
			await expect(boxOf(panel)).toEqual(reserved);
		});
	},
};
