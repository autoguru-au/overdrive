import {
	CarIcon,
	ClipboardCheckIcon,
	MagnifyingGlassIcon,
	ReceiptIcon,
} from '@autoguru/icons';
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import React, { type SVGAttributes, useState } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { FlexInline } from '../Flex/FlexInline';
import { Heading } from '../Heading/Heading';
import { Icon } from '../Icon/Icon';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

import {
	EmptyState,
	type EmptyStateHeadingLevel,
	type EmptyStateProps,
} from './EmptyState';

const GUIDE = `
\`EmptyState\` stands in for content that is not there: a list with no items
yet, a search with no results, a panel waiting on its first upload. It says what
is empty, why, and what to do about it.

**One statement, then the way out.** The icon, the heading and the description
sit close together and read as one thing. The actions stand a step apart. The
copy keeps to a short, centred measure however wide the space is, so it never
runs out into one flat line.

**Lead with an icon.** Pass \`icon\` and it is drawn in a soft tile sized to
\`size\`. Use \`media\` only when you have an illustration: it takes the
icon's place, in a fixed square per \`size\`. An \`<img>\` or \`<svg>\` passed
directly is fitted to the square. Both are decorative and hidden from assistive
technology, so keep links and controls out of them. Media that carries meaning
is exposed when the element passed carries \`aria-label\`,
\`aria-labelledby\` or a non-empty \`alt\`.

**Actions.** Put the primary action first. Actions sit side by side while they
fit and stack at one shared width when they do not, so a narrow screen never
shows a ragged wrap. One primary action is usual. A search with no results
often needs only a quiet way to clear it.

**Every word is yours.** The component holds no copy: \`heading\`,
\`description\` and the labels of the \`actions\` all arrive through props, so
they can be translated. Long words break inside the empty state. Hyphenation
is the page's choice and is inherited: a page that sets \`lang\` and
\`hyphens: auto\` gets long compounds broken at syllables.

**Reserve the space.** An empty state usually replaces content of a known size.
Give it that size and the page does not move when one gives way to the other:
pass a \`className\` that sets \`min-block-size\`, or place it in a flex or grid
container that already has that size and stretches its items, as both do by
default. It fills the space and centres itself. A plain block container, or one
that aligns its items to the start or the centre, does not stretch it: use
\`className\` there.

**The heading is a real heading.** Set \`headingLevel\` to the level that
follows the heading above it on the page. It changes the element, not the look.

**Not for failures.** Content that failed to load is an error, not an empty
state. Use \`Alert\`, which carries the tone and the role for it.

**Announce it when it arrives.** An empty state that appears in answer to
something the user did, such as a search, is a status message. Render it inside
a live region that is already on the page so assistive technology reads it out.

**Motion.** None. The surface that swaps content for an empty state owns that
transition.
`;

const INLINE_RADIO = 'inline-radio';
const ROOT_SELECTOR = '[data-od-component="empty-state"]';
const HEADING_LEVELS: EmptyStateHeadingLevel[] = ['h2', 'h3', 'h4'];

const ADD_VEHICLE_LABEL = 'Add a vehicle';
const IMPORT_LABEL = 'Import from a file';
const ILLUSTRATION_LABEL = 'An empty in-tray';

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
	<svg fill="none" viewBox="8 4 80 80" {...props}>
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
	title: 'Components/Empty State',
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
		icon: CarIcon,
		actions: <Button variant="primary">{ADD_VEHICLE_LABEL}</Button>,
	},
	argTypes: {
		headingLevel: { control: INLINE_RADIO, options: HEADING_LEVELS },
		size: { control: INLINE_RADIO, options: ['standard', 'compact'] },
		icon: { control: false },
		media: { control: false },
		actions: { control: false },
		className: { table: { disable: true } },
		testId: { table: { disable: true } },
	},
} satisfies Meta<typeof EmptyState>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Sets the language of a story's copy, as the page would. A page in a
 * language that sets long compounds also turns hyphenation on, and the copy
 * inherits it.
 */
const inLanguage =
	(lang: string, dir?: 'rtl'): Decorator =>
	(Story) => (
		<div dir={dir} lang={lang} style={{ hyphens: 'auto' }}>
			<Story />
		</div>
	);

/**
 * The full set: an icon in its tile, the heading, a description and one
 * primary action.
 */
export const Standard: Story = {};

/**
 * `compact` steps the type, the icon and the spacing down for a card, a
 * table body or a side panel. The action steps down with it: that is the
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

/**
 * A search that found nothing. The heading repeats what was searched for, and
 * the way out is a quiet action that clears it.
 */
export const NoResults: Story = {
	args: {
		heading: 'No results for “hilux”',
		description: 'Try a different registration, driver or supplier.',
		icon: MagnifyingGlassIcon,
		actions: <Button variant="secondary">Clear search</Button>,
	},
};

/**
 * An illustration goes in `media` and takes the icon's place. An `<img>` or
 * `<svg>` is fitted to the media box and keeps its proportions. With no
 * accessible name it is decorative, so assistive technology skips it.
 */
export const WithIllustration: Story = {
	args: {
		icon: undefined,
		media: <Illustration />,
	},
};

/**
 * `compact` with an illustration: the media box is a step smaller, and the
 * rest follows the compact scale.
 */
export const CompactWithIllustration: Story = {
	args: {
		...Compact.args,
		icon: undefined,
		media: <Illustration />,
	},
};

/**
 * Two actions, the primary one first. They sit side by side while they fit
 * and stack at one shared width on a narrow screen.
 */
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
 * Only `heading` is required. Everything else is left out, not left blank.
 * On its own the heading reads as a title, so give it an icon or a
 * description wherever there is room.
 */
export const RequiredPropsOnly: Story = {
	args: {
		description: undefined,
		icon: undefined,
		actions: undefined,
	},
};

/**
 * On a tinted surface the icon's tile stays a step darker than what it sits
 * on, so it still reads as a tile.
 */
export const OnATintedSurface: Story = {
	render: (args) => (
		<Box backgroundColor="emphasisLight" borderRadius="md">
			<EmptyState {...args} />
		</Box>
	),
};

/**
 * In a container that already has a block size, the empty state fills it and
 * centres itself, so the page does not move when content gives way to it. A
 * flex or grid container stretches it by default.
 */
export const FillsItsContainer: Story = {
	render: (args) => (
		<Box
			borderColor="default"
			borderRadius="md"
			borderStyle="solid"
			borderWidth="1"
			display="flex"
			style={{ blockSize: '32rem' }}
		>
			<EmptyState {...args} />
		</Box>
	),
};

const TABLE_COLUMNS = ['Vehicle', 'Driver', 'Next service', 'Cost to date'];

/** Story-only: a bordered panel with a heading row. */
const Panel = ({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) => (
	<Box
		backgroundColor="default"
		borderColor="default"
		borderRadius="md"
		borderStyle="solid"
		borderWidth="1"
		display="flex"
		flexDirection="column"
		overflow="hidden"
	>
		<Box
			alignItems="center"
			borderBottomColor="default"
			borderBottomStyle="solid"
			borderBottomWidth="1"
			display="flex"
			gap="3"
			justifyContent="space-between"
			paddingX="4"
			paddingY="3"
		>
			<Heading as="h2" size="4">
				{title}
			</Heading>
		</Box>
		{children}
	</Box>
);

/**
 * Where it is most often met: the body of a table with nothing to list, and
 * the cards of a dashboard under it. Cards in a row share one anatomy, so
 * their icons and headings line up. `compact` is used throughout, and
 * `headingLevel` follows each panel's own heading.
 */
export const InAPanel: Story = {
	args: {
		size: 'compact',
		headingLevel: 'h3',
		actions: (
			<Button size="small" variant="primary">
				{ADD_VEHICLE_LABEL}
			</Button>
		),
	},
	render: (args) => (
		<Stack space="4">
			<Panel title="Vehicles">
				<Box
					backgroundColor="emphasisLight"
					borderBottomColor="default"
					borderBottomStyle="solid"
					borderBottomWidth="1"
					display="flex"
					paddingX="4"
					paddingY="2"
				>
					{TABLE_COLUMNS.map((column, index) => (
						<Box
							// A narrow screen shows the first two columns.
							display={index < 2 ? 'block' : ['none', 'block']}
							flexGrow="1"
							key={column}
							style={{ flexBasis: 0 }}
						>
							<Text color="secondary" size="2" weight="semiBold">
								{column}
							</Text>
						</Box>
					))}
				</Box>
				<EmptyState {...args} />
			</Panel>
			<Box
				gap="4"
				style={{
					display: 'grid',
					gridTemplateColumns:
						'repeat(auto-fit, minmax(min(100%, 15rem), 1fr))',
				}}
			>
				<Panel title="Upcoming services">
					<EmptyState
						{...args}
						actions={undefined}
						description="Services due in the next 30 days appear here."
						heading="Nothing due"
						icon={ClipboardCheckIcon}
					/>
				</Panel>
				<Panel title="Recent invoices">
					<EmptyState
						{...args}
						actions={undefined}
						description="Invoices from your suppliers appear here."
						heading="No invoices yet"
						icon={ReceiptIcon}
					/>
				</Panel>
			</Box>
		</Stack>
	),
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
		// Text that will not break spills out of its box without widening
		// it, so the box alone would not show it.
		await expect(element.scrollWidth).toBeLessThanOrEqual(
			element.clientWidth + 1,
		);
	}
};

/**
 * German sets long compound words. They break inside the empty state rather
 * than widen it, and long action labels stack once they no longer fit side by
 * side.
 */
export const LongCopyInGerman: Story = {
	decorators: [inLanguage('de')],
	args: {
		heading: 'Noch keine Fahrzeugwartungsverlaufsaufzeichnungen vorhanden',
		description:
			'Sobald Sie Wartungsrechnungen, Kraftstoffabrechnungen oder Telematikdaten hochladen, erscheinen die Kostenstellenzuordnungen und Fahrzeugverfügbarkeitsübersichten hier.',
		actions: (
			<>
				<Button variant="primary">Wartungsrechnungen hochladen</Button>
				<Button variant="secondary">Telematikdaten verbinden</Button>
			</>
		),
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
export const LongCopyInJapanese: Story = {
	decorators: [inLanguage('ja')],
	args: {
		heading: '車両の整備履歴はまだ登録されていません',
		description:
			'整備請求書、燃料明細、テレマティクスのデータをアップロードすると、車両ごとの費用と稼働状況がここに表示されます。',
		actions: <Button variant="primary">アップロード</Button>,
	},
	play: async ({ canvasElement, step }) => {
		await step('lines break inside the empty state', async () => {
			await expectNoInlineOverflow(canvasElement);
		});
	},
};

/**
 * The hardest case: `compact`, long German copy and two actions in a card a
 * side panel wide. The copy breaks inside the card and the actions stack.
 */
export const LongCopyInANarrowPanel: Story = {
	decorators: [inLanguage('de')],
	args: {
		...LongCopyInGerman.args,
		size: 'compact',
		headingLevel: 'h3',
		actions: (
			<>
				<Button size="small" variant="primary">
					Wartungsrechnungen hochladen
				</Button>
				<Button size="small" variant="secondary">
					Telematikdaten verbinden
				</Button>
			</>
		),
	},
	render: (args) => (
		<Box style={{ maxInlineSize: '16rem' }}>
			<Panel title="Wartungsverlauf">
				<EmptyState {...args} />
			</Panel>
		</Box>
	),
	play: async ({ canvasElement, step }) => {
		await step('long words wrap inside the empty state', async () => {
			await expectNoInlineOverflow(canvasElement);
		});
	},
};

/**
 * Right to left. The copy is centred either way, and the primary action
 * leads from the right.
 */
export const RightToLeft: Story = {
	decorators: [inLanguage('fa', 'rtl')],
	args: {
		heading: 'هنوز خودرویی ندارید',
		description:
			'خودروهایی که به ناوگانتان اضافه می‌کنید، همراه با سوابق سرویس و هزینه‌ها اینجا نمایش داده می‌شوند.',
		actions: (
			<>
				<Button variant="primary">افزودن خودرو</Button>
				<Button variant="secondary">وارد کردن از فایل</Button>
			</>
		),
	},
};

/**
 * Media that carries meaning takes a name from the consumer. The slot is then
 * left in the accessibility tree. Media takes the icon's place when both are
 * passed.
 */
export const LabelledMedia: Story = {
	tags: ['test', '!autodocs'],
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

		await step('the media takes the place of the icon', async () => {
			const root =
				canvasElement.querySelector<HTMLElement>(ROOT_SELECTOR);

			// The media, the copy and the actions: no icon tile beside them.
			await expect(root?.children).toHaveLength(3);
		});
	},
};

/**
 * `headingLevel` sets the element so the empty state fits the page's outline.
 * All three look the same.
 */
export const HeadingLevels: Story = {
	tags: ['test', '!autodocs'],
	args: {
		size: 'compact',
		icon: undefined,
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

/**
 * The component's contract, checked in a real browser: a real heading at the
 * given level, a decorative icon kept out of the accessibility tree, and an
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
			'hides the decorative icon from assistive technology',
			async () => {
				const tile = root?.firstElementChild;

				await expect(tile).toHaveAttribute('aria-hidden', 'true');
				await expect(tile?.querySelector('svg')).not.toBeNull();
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
