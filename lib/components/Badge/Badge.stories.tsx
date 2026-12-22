import {
	AlertCircleIcon,
	CheckCircleIcon,
	InfoIcon,
	WarningCircleIcon,
} from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { type ComponentProps, useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

import { Badge, type BadgeProps } from './Badge';

type Story = StoryObj<typeof Badge>;

const colours: ReadonlyArray<ComponentProps<typeof Badge>['colour']> = [
	'blue',
	'red',
	'green',
	'yellow',
	'neutral',
] as const;

const icons = {
	WarningCircleIcon,
	InfoIcon,
	CheckCircleIcon,
	AlertCircleIcon,
};

export default {
	title: 'Content/Badge',
	component: Badge,
	argTypes: {
		icon: {
			control: 'select',
			options: Object.keys(icons),
			mapping: icons,
		},
		iconPosition: {
			control: 'inline-radio',
			options: ['start', 'end'],
		},
	},
} satisfies Meta<typeof Badge>;

export const Standard: Story = {
	decorators: [],
	args: {
		label: 'TITANIUM',
	},
};

export const StandardAllColours: Story = {
	decorators: [
		(story) => (
			<div
				style={{
					display: 'grid',
					gridAutoFlow: 'row dense',
					gridGap: '10px',
				}}
			>
				<div
					style={{
						display: 'grid',
						gap: '10px',
						gridTemplateColumns:
							'repeat(auto-fit, minmax(10px, max-content))',
					}}
				>
					{story()}
				</div>
			</div>
		),
	],
	args: {
		label: 'TITANIUM',
	},
	render: (args) => (
		<>
			{colours.map((colour) => (
				<Badge key={colour} {...args} colour={colour} />
			))}
		</>
	),
};

export const LargeAllColours: Story = {
	decorators: StandardAllColours.decorators,
	args: {
		label: 'TITANIUM',
		size: 'large',
	},
	render: (args) => (
		<>
			{colours.map((colour) => (
				<Badge key={colour} {...args} colour={colour} />
			))}
		</>
	),
};

export const SmallAllColours: Story = {
	decorators: StandardAllColours.decorators,
	args: {
		label: 'TITANIUM',
		size: 'small',
	},
	render: (args) => (
		<>
			{colours.map((colour) => (
				<Badge key={colour} {...args} colour={colour} />
			))}
		</>
	),
};

export const Inverted: Story = {
	decorators: StandardAllColours.decorators,
	args: {
		label: 'TITANIUM',
		look: 'inverted',
	},
};

export const InvertedAllColours: Story = {
	decorators: StandardAllColours.decorators,
	args: {
		label: 'TITANIUM',
		look: 'inverted',
	},
	render: (args) => (
		<>
			{colours.map((colour) => (
				<Badge key={colour} {...args} colour={colour} />
			))}
		</>
	),
};

const sizes = ['small', 'standard', 'large'] as const satisfies ReadonlyArray<
	BadgeProps['size']
>;

/** The looks with a surface: every look but ghost, which needs an icon. */
const surfaceLooks = [
	'standard',
	'inverted',
	'outlined',
] as const satisfies ReadonlyArray<BadgeProps['look']>;

const looks = [...surfaceLooks, 'ghost'] as const;

const filledLooks = ['standard', 'inverted'] as const satisfies ReadonlyArray<
	BadgeProps['look']
>;

/** The height each size draws at with `uppercase={false}`. */
const heights = {
	small: 20,
	standard: 22,
	large: 32,
} as const satisfies Record<(typeof sizes)[number], number>;

/**
 * `uppercase={false}`: every colour of the standard and inverted looks at
 * every size, one size to a row. Labels show exactly as passed in, with no
 * added letter-spacing. Without it a badge keeps its uppercase look.
 */
export const SentenceCaseAllCombinations: Story = {
	tags: ['test'],
	args: {
		uppercase: false,
		label: 'Titanium',
	},
	render: (args) => (
		<Box display="flex" flexDirection="column" gap="5">
			{filledLooks.map((look) => (
				<Box key={look} display="flex" flexDirection="column" gap="3">
					{sizes.map((size) => (
						<Box
							key={size}
							alignItems="center"
							display="flex"
							flexWrap="wrap"
							gap="2"
						>
							{colours.map((colour) => (
								<Badge
									key={colour}
									{...args}
									colour={colour}
									look={look}
									size={size}
									testId={`badge-${look}-${size}-${colour}`}
								/>
							))}
						</Box>
					))}
				</Box>
			))}
		</Box>
	),
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);

		await step('the label keeps the case it was given', async () => {
			const badge = canvas.getAllByTestId(
				'badge-standard-standard-neutral',
			)[0];
			const { letterSpacing, textTransform } = getComputedStyle(badge);

			await expect(badge).toHaveTextContent(args.label);
			await expect(textTransform).toBe('none');
			await expect(letterSpacing).toBe('normal');
		});

		for (const size of sizes) {
			await step(
				`a ${size} badge is ${heights[size]}px tall`,
				async () => {
					for (const look of filledLooks) {
						const badge = canvas.getAllByTestId(
							`badge-${look}-${size}-neutral`,
						)[0];

						await expect(badge.getBoundingClientRect().height).toBe(
							heights[size],
						);
					}
				},
			);
		}

		await step('each look gives every colour its own fill', async () => {
			for (const look of filledLooks) {
				const fills = colours.map(
					(colour) =>
						getComputedStyle(
							canvas.getAllByTestId(
								`badge-${look}-standard-${colour}`,
							)[0],
						).backgroundColor,
				);

				await expect(new Set(fills).size).toBe(colours.length);
			}
		});
	},
};

/**
 * The outlined look: a bordered badge on the default surface, with its label
 * in body ink. It is the quiet one of the bordered looks, for a label that
 * identifies a thing rather than reports on it, such as a registration plate.
 */
export const Outlined: Story = {
	args: {
		label: 'XQR482',
		look: 'outlined',
	},
};

/**
 * Every colour at every size, one size to a row. `colour` sets the border
 * only: the label stays in body ink, which holds its contrast in every colour.
 * Neutral is the default and suits an identifier. A colour ties the badge to a
 * group drawn in that colour elsewhere; to report a status, use a filled look.
 */
export const OutlinedAllColours: Story = {
	args: {
		label: 'TITANIUM',
		look: 'outlined',
	},
	render: (args) => (
		<Box display="flex" flexDirection="column" gap="5">
			{sizes.map((size) => (
				<Box
					key={size}
					display="flex"
					alignItems="center"
					flexWrap="wrap"
					gap="2"
				>
					{colours.map((colour) => (
						<Badge
							key={colour}
							{...args}
							colour={colour}
							size={size}
						/>
					))}
				</Box>
			))}
		</Box>
	),
};

/** Story-only: vehicles of the kind a plate badge sits beside. */
const VEHICLES = [
	{
		name: 'Toyota HiAce LWB',
		detail: 'Van · Brisbane depot',
		plate: 'XQR482',
		status: 'On the road',
		colour: 'neutral',
	},
	{
		name: 'Ford Ranger XLT',
		detail: 'Ute · Gold Coast depot',
		plate: '1FT9KQ',
		status: 'In workshop',
		colour: 'blue',
	},
	{
		name: 'Isuzu NPR 45-155',
		detail: 'Truck · Brisbane depot',
		plate: 'YKB07M',
		status: 'Off road',
		colour: 'red',
	},
	{
		name: 'Mercedes-Benz Sprinter 419 CDI LWB High Roof',
		detail: 'Refrigerated van · Sunshine Coast depot',
		plate: '883ZTW',
		status: 'On the road',
		colour: 'neutral',
	},
] as const satisfies ReadonlyArray<{
	name: string;
	detail: string;
	plate: string;
	status: string;
	colour: BadgeProps['colour'];
}>;

/**
 * The same label in each look, at each size. An outlined badge is as tall as a
 * filled one, so the looks sit on one line. It is wider by its border: the
 * label keeps the full padding inside the line.
 */
export const OutlinedBesideTheOtherLooks: Story = {
	args: {
		label: 'XQR482',
	},
	render: (args) => (
		<Box display="flex" flexDirection="column" gap="4">
			{sizes.map((size) => (
				<Box
					key={size}
					alignItems="center"
					display="flex"
					flexWrap="wrap"
					gap="2"
				>
					{surfaceLooks.map((look) => (
						<Badge key={look} {...args} look={look} size={size} />
					))}
				</Box>
			))}
		</Box>
	),
};

/**
 * Where it is met: a list of vehicles. The status sits in a filled badge at
 * the end of each name's row, and the plate is outlined on the row below,
 * beside the depot. The plate identifies and the status reports, so the two
 * looks do not compete. Neither badge gives up width: a long name or detail
 * wraps beside it, as in the last row.
 */
export const OutlinedInAVehicleList: Story = {
	args: {
		look: 'outlined',
	},
	render: (args) => (
		<Box
			backgroundColor="default"
			borderColor="default"
			borderRadius="md"
			borderStyle="solid"
			borderWidth="1"
			maxWidth="small"
		>
			<Stack dividers space="none">
				{VEHICLES.map(({ name, detail, plate, status, colour }) => (
					<Box key={plate} paddingX="4" paddingY="3">
						<Stack space="2">
							<Box
								alignItems="center"
								display="flex"
								gap="3"
								justifyContent="spaceBetween"
							>
								<Text
									color="primary"
									size="3"
									weight="semiBold"
								>
									{name}
								</Text>
								{/* Holds its width, so the status shows in full. */}
								<Box flexShrink="0">
									<Badge
										colour={colour}
										label={status}
										look="inverted"
									/>
								</Box>
							</Box>
							<Box alignItems="center" display="flex" gap="2">
								{/* A plate never gives up width: the detail wraps. */}
								<Box flexShrink="0">
									<Badge {...args} label={plate} />
								</Box>
								<Text color="secondary" size="2">
									{detail}
								</Text>
							</Box>
						</Stack>
					</Box>
				))}
			</Stack>
		</Box>
	),
};

/**
 * An outlined badge carries its own surface, so it reads the same on a tinted
 * panel as on a white one.
 */
export const OutlinedOnATintedSurface: Story = {
	args: {
		label: 'XQR482',
		look: 'outlined',
	},
	render: (args) => (
		<Box
			alignItems="center"
			backgroundColor="emphasisInactive"
			borderRadius="md"
			display="flex"
			flexWrap="wrap"
			gap="3"
			padding="4"
		>
			{colours.map((colour) => (
				<Badge key={colour} {...args} colour={colour} />
			))}
		</Box>
	),
};

/**
 * The least a badge holds: one character, at every size. The badge is never
 * narrower than it is tall, so one character makes a square.
 */
export const OutlinedMinimalContent: Story = {
	args: {
		label: 'P',
		look: 'outlined',
	},
	render: (args) => (
		<Box alignItems="center" display="flex" gap="3">
			{sizes.map((size) => (
				<Badge key={size} {...args} size={size} />
			))}
		</Box>
	),
};

/** The same badge twice: free to size itself, then held to a narrow column. */
const FreeAndNarrow = (args: BadgeProps) => (
	<Box display="flex" flexDirection="column" alignItems="start" gap="3">
		<Badge {...args} />
		<Box display="flex" width="12">
			<Badge {...args} />
		</Box>
	</Box>
);

const staysOnOneLine: Story['play'] = async ({ args, canvasElement, step }) => {
	// A font arriving mid-test would change the widths compared below.
	await document.fonts.ready;

	// Both badges are found by the whole label, so it is whole in the document.
	const [free, narrow] = within(canvasElement).getAllByText(args.label);

	await step('a long label stays on one line', async () => {
		await expect(narrow.getBoundingClientRect().height).toBe(
			free.getBoundingClientRect().height,
		);
	});

	await step(
		'a narrow column truncates it rather than overflowing',
		async () => {
			await expect(narrow.getBoundingClientRect().width).toBe(
				narrow.parentElement!.getBoundingClientRect().width,
			);
			await expect(narrow.scrollWidth).toBeGreaterThan(
				narrow.clientWidth,
			);
			await expect(getComputedStyle(narrow).textOverflow).toBe(
				'ellipsis',
			);
		},
	);
};

/**
 * A long German label, free and then held to a narrow column. It stays on one
 * line, and in the narrow column it ends in an ellipsis.
 */
export const OutlinedLongCopyInGerman: Story = {
	tags: ['test'],
	args: {
		label: 'Hauptuntersuchung überfällig',
		look: 'outlined',
	},
	render: (args) => <FreeAndNarrow {...args} />,
	play: staysOnOneLine,
};

/** A long Japanese label, free and then held to a narrow column. */
export const OutlinedLongCopyInJapanese: Story = {
	...OutlinedLongCopyInGerman,
	args: {
		label: '自動車検査証の有効期間の満了する日',
		look: 'outlined',
	},
};

/**
 * Persian, set right to left: the label starts from the right, and in the
 * narrow column the ellipsis falls at its left end.
 */
export const OutlinedRightToLeft: Story = {
	...OutlinedLongCopyInGerman,
	args: {
		label: 'اعتبار ثبت خودرو منقضی شده',
		look: 'outlined',
	},
	decorators: [
		(Story) => (
			<div dir="rtl">
				<Story />
			</div>
		),
	],
};

type LookSwitcherProps = BadgeProps & {
	/** Names the control that moves the badge to its next look */
	nextLookLabel: string;
};

/** One badge that a button walks through every look with a surface. */
const LookSwitcher = ({ nextLookLabel, ...badgeProps }: LookSwitcherProps) => {
	const [index, setIndex] = useState(0);

	return (
		<Box display="flex" alignItems="center" gap="3">
			<Badge {...badgeProps} look={surfaceLooks[index]} />
			<Button
				size="small"
				withDoubleClicks
				onClick={() =>
					setIndex((current) => (current + 1) % surfaceLooks.length)
				}
			>
				{nextLookLabel}
			</Button>
		</Box>
	);
};

type LookSwitcherStory = StoryObj<LookSwitcherProps>;

/**
 * What every look shares. Width is left out: an outlined badge keeps its full
 * inline padding inside its border, so it is wider than a filled one.
 */
const edges = ['x', 'y', 'height'] as const;

const boxOf = (element: HTMLElement) => {
	const { x, y, width, height } = element.getBoundingClientRect();

	return { x, y, width, height };
};

export const InteractionTest: LookSwitcherStory = {
	tags: ['test', '!autodocs', 'skip-themes'],
	// One viewport is enough: the snapshot is there so CI runs the play function.
	parameters: { chromatic: { viewports: [1024] } },
	args: {
		label: 'XQR482',
		nextLookLabel: 'Next look',
	},
	render: (args) => <LookSwitcher {...args} />,
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const badge = canvas.getAllByText(args.label)[0];
		const nextLook = canvas.getAllByRole('button', {
			name: args.nextLookLabel,
		})[0];

		const border = () => {
			const computed = getComputedStyle(badge);

			return {
				styles: [
					computed.borderTopStyle,
					computed.borderRightStyle,
					computed.borderBottomStyle,
					computed.borderLeftStyle,
				],
				widths: [
					computed.borderTopWidth,
					computed.borderRightWidth,
					computed.borderBottomWidth,
					computed.borderLeftWidth,
				].map((width) => Number.parseFloat(width)),
			};
		};
		const noBorder = {
			styles: ['none', 'none', 'none', 'none'],
			widths: [0, 0, 0, 0],
		};
		const fill = () => getComputedStyle(badge).backgroundColor;
		const standardFill = fill();

		await step(
			'the standard look shows the label with no border',
			async () => {
				await expect(badge).toBeVisible();
				await expect(badge).toHaveTextContent(args.label);
				await expect(border()).toEqual(noBorder);
			},
		);

		await step(
			'the inverted look keeps the label with no border',
			async () => {
				await userEvent.click(nextLook);

				await expect(fill()).not.toBe(standardFill);
				await expect(badge).toHaveTextContent(args.label);
				await expect(border()).toEqual(noBorder);
			},
		);

		await step(
			'the outlined look keeps the label inside a border',
			async () => {
				await userEvent.click(nextLook);

				const { styles, widths } = border();

				await expect(badge).toHaveTextContent(args.label);
				await expect(styles).toEqual([
					'solid',
					'solid',
					'solid',
					'solid',
				]);
				await expect(widths[0]).toBeGreaterThan(0);
				await expect(new Set(widths).size).toBe(1);
			},
		);
	},
};

export const ZeroLayoutShift: LookSwitcherStory = {
	...InteractionTest,
	render: (args) => (
		<Box display="flex" flexDirection="column" alignItems="start" gap="3">
			{sizes.map((size) => (
				<LookSwitcher key={size} {...args} size={size} />
			))}
		</Box>
	),
	play: async ({ args, canvasElement, step }) => {
		// A font arriving mid-test would change the boxes compared below.
		await document.fonts.ready;

		const canvas = within(canvasElement);
		const badges = canvas.getAllByText(args.label);
		const nextLooks = canvas.getAllByRole('button', {
			name: args.nextLookLabel,
		});

		for (const [index, size] of sizes.entries()) {
			await step(
				`the ${size} badge keeps its place and height in every look`,
				async () => {
					const before = boxOf(badges[index]);

					for (let look = 0; look < surfaceLooks.length; look++) {
						await userEvent.click(nextLooks[index]);

						const after = boxOf(badges[index]);

						// A border snaps to whole device pixels and padding does
						// not, so allow less than a pixel between the two.
						for (const edge of edges) {
							await expect(
								Math.abs(after[edge] - before[edge]),
							).toBeLessThan(1);
						}
					}
				},
			);
		}
	},
};

/**
 * The ghost look: no fill and no border. The label stays in secondary ink and
 * `colour` tints the icon only, so the icon carries the status and the label
 * names it. It is as tall as the other looks, and its label lines up with the
 * text around it.
 */
export const Ghost: Story = {
	args: {
		label: 'Overdue',
		look: 'ghost',
		colour: 'yellow',
		icon: WarningCircleIcon,
	},
};

/** Every colour at every size, with the icon at the start and at the end. */
export const GhostAllColours: Story = {
	args: {
		label: 'Badge',
		look: 'ghost',
	},
	render: (args) => (
		<Box display="flex" flexDirection="column" gap="5">
			{sizes.flatMap((size) =>
				(['start', 'end'] as const).map((iconPosition) => (
					<Box
						key={`${size}-${iconPosition}`}
						display="flex"
						alignItems="center"
						flexWrap="wrap"
						gap="4"
					>
						{colours.map((colour = 'neutral') => (
							<Badge
								key={colour}
								{...args}
								colour={colour}
								icon={glyphs[colour]}
								iconPosition={iconPosition}
								size={size}
							/>
						))}
					</Box>
				)),
			)}
		</Box>
	),
};

/** An icon before the label. Pick another glyph or side in the controls. */
export const WithIcon: Story = {
	args: {
		label: 'Overdue',
		colour: 'yellow',
		icon: WarningCircleIcon,
	},
};

const iconPositions = [
	undefined,
	'start',
	'end',
] as const satisfies ReadonlyArray<BadgeProps['iconPosition']>;

/** Story-only: a status glyph for each colour, as the design pairs them. */
const glyphs = {
	neutral: InfoIcon,
	blue: InfoIcon,
	green: CheckCircleIcon,
	yellow: WarningCircleIcon,
	red: AlertCircleIcon,
} as const;

interface IconRowProps extends Pick<BadgeProps, 'label' | 'size'> {
	look: (typeof looks)[number];
}

/**
 * Every colour with no icon, an icon at the start and an icon at the end. A
 * ghost badge needs an icon, so its row leaves out the badges with none.
 */
const IconRow = ({ look, ...args }: IconRowProps) => (
	<Box alignItems="center" display="flex" flexWrap="wrap" gap="2">
		{iconPositions
			.filter((iconPosition) => look !== 'ghost' || iconPosition)
			.flatMap((iconPosition) =>
				colours.map((colour = 'neutral') =>
					look === 'ghost' ? (
						<Badge
							key={`${iconPosition}-${colour}`}
							{...args}
							colour={colour}
							icon={glyphs[colour]}
							iconPosition={iconPosition}
							look={look}
						/>
					) : (
						<Badge
							key={`${iconPosition}-${colour}`}
							{...args}
							colour={colour}
							icon={iconPosition ? glyphs[colour] : undefined}
							iconPosition={iconPosition}
							look={look}
						/>
					),
				),
			)}
	</Box>
);

/**
 * No icon, an icon at the start and an icon at the end, in every look and
 * size. The icon is as tall as one line of the label, so a badge with an icon
 * is as tall as one without, and it takes the label's colour.
 */
export const IconInEveryLookAndSize: Story = {
	args: {
		label: 'TITANIUM',
	},
	render: (args) => (
		<Box display="flex" flexDirection="column" gap="5">
			{looks.flatMap((look) =>
				sizes.map((size) => (
					<IconRow
						key={`${look}-${size}`}
						{...args}
						look={look}
						size={size}
					/>
				)),
			)}
		</Box>
	),
};

const BADGE_SELECTOR = '[data-od-component="badge"]';

const glyphOf = (label: HTMLElement) =>
	label
		.closest(BADGE_SELECTOR)!
		.querySelector<HTMLElement>('[data-od-component="icon"]')!;

const iconStaysWhole: Story['play'] = async ({ args, canvasElement, step }) => {
	// A font arriving mid-test would change the widths compared below.
	await document.fonts.ready;

	const [free, narrow] = within(canvasElement).getAllByText(args.label);

	await step('a narrow column truncates the label', async () => {
		await expect(narrow.scrollWidth).toBeGreaterThan(narrow.clientWidth);
		await expect(getComputedStyle(narrow).textOverflow).toBe('ellipsis');
	});

	await step('the icon keeps its full size inside the badge', async () => {
		const badge = narrow.closest(BADGE_SELECTOR)!.getBoundingClientRect();
		const glyph = glyphOf(narrow).getBoundingClientRect();

		await expect(glyph.width).toBe(
			glyphOf(free).getBoundingClientRect().width,
		);
		await expect(glyph.left).toBeGreaterThanOrEqual(badge.left);
		await expect(glyph.right).toBeLessThanOrEqual(badge.right);
	});
};

/**
 * A long label with an icon, free and then held to a narrow column. The label
 * gives up its width to the ellipsis and the icon stays whole.
 */
export const IconWithLongCopy: Story = {
	tags: ['test'],
	args: {
		label: 'Hauptuntersuchung überfällig',
		colour: 'red',
		icon: AlertCircleIcon,
	},
	render: (args) => <FreeAndNarrow {...args} />,
	play: iconStaysWhole,
};

/** The same, with the icon at the end. */
export const IconAtTheEndWithLongCopy: Story = {
	...IconWithLongCopy,
	args: {
		...IconWithLongCopy.args,
		iconPosition: 'end',
	},
};

/**
 * Persian, set right to left. `start` and `end` follow the reading direction,
 * so the icon at the start sits to the right of the label.
 */
export const IconRightToLeft: Story = {
	...IconWithLongCopy,
	args: {
		label: 'اعتبار ثبت خودرو منقضی شده',
		colour: 'yellow',
		icon: WarningCircleIcon,
	},
	decorators: OutlinedRightToLeft.decorators,
};

/** Story-only: a status for each colour, with the glyph the design pairs it with. */
const GHOST_STATUSES = [
	{ colour: 'yellow', icon: WarningCircleIcon, label: 'Service due' },
	{ colour: 'neutral', icon: InfoIcon, label: 'Not booked' },
	{ colour: 'blue', icon: InfoIcon, label: 'Quote sent' },
	{ colour: 'green', icon: CheckCircleIcon, label: 'Roadworthy' },
	{ colour: 'red', icon: AlertCircleIcon, label: 'Off road' },
] as const satisfies ReadonlyArray<{
	colour: BadgeProps['colour'];
	icon: BadgeProps['icon'];
	label: string;
}>;

/**
 * One row of the ghost test: a ghost badge per colour, and a filled badge the
 * test measures their height against. The filled badge is hidden and out of
 * the flow, so it stays out of the snapshot.
 */
const GhostRow = ({ size }: Pick<BadgeProps, 'size'>) => (
	<Box alignItems="center" display="flex" flexWrap="wrap" gap="2">
		<div aria-hidden style={{ position: 'absolute', visibility: 'hidden' }}>
			<Badge label="Filled" size={size} />
		</div>
		{GHOST_STATUSES.map(({ colour, icon, label }) => (
			<Badge
				key={colour}
				colour={colour}
				icon={icon}
				label={label}
				look="ghost"
				size={size}
			/>
		))}
	</Box>
);

export const GhostInteractionTest: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	// One viewport is enough: the snapshot is there so CI runs the play function.
	parameters: { chromatic: { viewports: [1024] } },
	render: () => (
		<Box display="flex" flexDirection="column" alignItems="start" gap="3">
			{sizes.map((size) => (
				<GhostRow key={size} size={size} />
			))}
		</Box>
	),
	play: async ({ canvasElement, step }) => {
		await document.fonts.ready;

		const canvas = within(canvasElement);
		const badgeOf = (label: string) =>
			canvas.getAllByText(label)[0].closest<HTMLElement>(BADGE_SELECTOR)!;
		const ghosts = GHOST_STATUSES.map(({ label }) => badgeOf(label));

		await step(
			'the label is the text, and the icon is hidden',
			async () => {
				for (const [index, { label }] of GHOST_STATUSES.entries()) {
					await expect(ghosts[index]).toHaveTextContent(label);
					await expect(
						ghosts[index].querySelector('svg'),
					).toHaveAttribute('aria-hidden', 'true');
				}
			},
		);

		await step('it has no surface and no inline padding', async () => {
			for (const ghost of ghosts) {
				const computed = getComputedStyle(ghost);

				await expect(computed.backgroundColor).toBe('rgba(0, 0, 0, 0)');
				await expect(computed.paddingLeft).toBe('0px');
				await expect(computed.paddingRight).toBe('0px');
			}
		});

		await step(
			'the label is one colour, and the icon carries the colour',
			async () => {
				const labelColours = new Set(
					ghosts.map((ghost) => getComputedStyle(ghost).color),
				);
				const iconColours = new Set(
					ghosts.map(
						(ghost) =>
							getComputedStyle(ghost.querySelector('svg')!).color,
					),
				);

				await expect(labelColours.size).toBe(1);
				await expect(iconColours.size).toBe(GHOST_STATUSES.length);
			},
		);

		await step('it is as tall as a filled badge at each size', async () => {
			const filled = canvas.getAllByText('Filled');
			const ghostRows = canvas.getAllByText(GHOST_STATUSES[0].label);

			for (const [index] of sizes.entries()) {
				const ghost =
					ghostRows[index].closest<HTMLElement>(BADGE_SELECTOR)!;

				await expect(
					Math.abs(
						ghost.getBoundingClientRect().height -
							filled[index].getBoundingClientRect().height,
					),
				).toBeLessThan(1);
			}
		});
	},
};
