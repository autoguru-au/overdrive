import { BuildingIcon, CarIcon, UserIcon } from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState, type ReactNode } from 'react';
import { expect, fireEvent, waitFor } from 'storybook/test';

import { focusOutlineStyle } from '../../styles/focusOutline.css';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { FlexInline } from '../Flex/FlexInline';
import { FlexStack } from '../Flex/FlexStack';
import { EAlignment } from '../Positioner/alignment';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';
import { Tooltip } from '../Tooltip/Tooltip';

import { Avatar, type AvatarProps, type AvatarType } from './Avatar';

const GUIDE = `
An avatar stands for a person, an organisation or an item. It shows a profile
image where there is one, and falls back to initials and then to an icon.

## What it shows

Give the avatar what you have and it shows the richest thing it can:

| You pass | It shows |
| --- | --- |
| \`src\` | The image. The fallback shows while it loads, and stays if it fails |
| \`initials\` | The initials |
| neither | The \`icon\`, which is a person unless you pass another |

\`type\` caps that. \`type="initials"\` never shows the image and \`type="icon"\`
shows only the icon, whatever else is passed. Leave it out unless you need to
hold an avatar back.

## Initials come from you

The avatar never works initials out from a name. The first letter of each word
is wrong for many names: family name first, a single name, a particle such as
*van* or *de*, or a script with no letters to take. Work them out where the
name and its locale are known and pass the result: one or two
characters. The avatar never draws part of what it is given: more than two
characters do not fit the frame, so it shows the icon in their place.

At \`small\` the frame leaves two wide letters, or two full-width characters,
little room. Prefer one character there for a script with full-width
characters.

## Size, shape and padding

| \`size\` | Frame | Initials | Icon | \`padded\` adds |
| --- | --- | --- | --- | --- |
| \`small\` | 24 | 10 | 16 | 8 on each side |
| \`medium\` *(default)* | 48 | 18 | 24 | 12 on each side |
| \`large\` | 64 | 24 | 32 | 16 on each side |

\`shape="circle"\` is for people. \`shape="square"\` is for organisations and
items, and is meant to serve as the DS-2026 Thumbnail. An image is cropped to
fill the frame, so give a square avatar a square mark and not a wide wordmark.

\`padded\` keeps clear space around the frame, so nothing can sit tight against
it. A padded \`small\` avatar is 40 pixels square, which also makes it a
comfortable target when the avatar is wrapped in a button or a link.

## Nothing moves

The frame is a fixed square, and so is a padded avatar. The fallback and the
image are laid over the frame and take no part in the layout, so an image that
loads, fails or changes repaints the frame and leaves everything around it
where it was. Avatars showing an image, initials or an icon line up with each
other for the same reason.

## Accessibility

Pass \`label\` when the avatar is the only thing that says who or what it stands
for. It is then announced as an image with that name, and the name stays the
same whether the image, the initials or the icon is showing.

Leave \`label\` out when the name is already written next to the avatar. The
avatar is then decorative and hidden from assistive technology, so the name is
not read twice.

An avatar is not interactive. To make one a link or a button, wrap it in that
element and name the element. Where sighted users also need the name and it is
not written beside the avatar, wrap the avatar in a \`Tooltip\`, as the With
Tooltip story does.
`;

const NAME = 'Jordan Lee';
const SIZES = ['small', 'medium', 'large'] as const;
const SHAPES = ['circle', 'square'] as const;
const FRAME_SIZE = { small: 24, medium: 48, large: 64 };
const PADDING = { small: 8, medium: 12, large: 16 };
const ICON_SIZE = { small: 16, medium: 24, large: 32 };
const INITIALS_SIZE = { small: 10, medium: 18, large: 24 };
const TYPES = ['profilePic', 'initials', 'icon'] as const;
const SURFACES = [
	['emphasisLight', 'Emphasis light'],
	['emphasisInactive', 'Emphasis inactive'],
	['reverse', 'Reverse'],
] as const;
const IMAGE_STATE = 'data-image-state';
const TRANSPARENT = 'rgba(0, 0, 0, 0)';

const icons = { UserIcon, BuildingIcon, CarIcon };

const svg = (body: string, width = 96) =>
	`data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='96' viewBox='0 0 ${width} 96'>${body}</svg>`,
	)}`;

/** A drawn portrait: an image that loads without the network. */
const PORTRAIT = svg(
	`<rect width='96' height='96' fill='lightsteelblue'/><circle cx='48' cy='38' r='18' fill='slategray'/><path d='M12 96a36 36 0 0 1 72 0z' fill='slategray'/>`,
);

/**
 * A portrait no other story loads. The browser cannot take it from memory, so
 * a story that shows it catches the avatar while the image is still loading.
 */
const UNSEEN_PORTRAIT = svg(
	`<rect width='96' height='96' fill='lightgray'/><circle cx='48' cy='38' r='18' fill='dimgray'/><path d='M12 96a36 36 0 0 1 72 0z' fill='dimgray'/>`,
);

/** An image twice as wide as it is tall, which the frame has to crop. */
const LANDSCAPE = svg(
	`<rect width='192' height='96' fill='lightsteelblue'/><path d='M0 96l64-56 40 32 32-24 56 48z' fill='slategray'/>`,
	192,
);

/** A mark on a transparent background, as many organisation logos are. */
const LOGO = svg(
	`<circle cx='48' cy='48' r='26' fill='none' stroke='slategray' stroke-width='12'/>`,
);

/** An image that fails to load without the network. */
const BROKEN = 'data:image/png;base64,AA==';

const meta = {
	title: 'Content/Avatar',
	component: Avatar,
	tags: ['new'],
	parameters: {
		// Accessibility violations fail the story tests instead of only
		// being listed.
		a11y: { test: 'error' },
		docs: {
			description: { component: GUIDE },
		},
	},
	args: {
		initials: 'JL',
		label: NAME,
	},
	argTypes: {
		type: {
			control: 'select',
			options: ['profilePic', 'initials', 'icon'],
		},
		size: { control: 'inline-radio', options: SIZES },
		shape: { control: 'inline-radio', options: SHAPES },
		icon: {
			control: 'select',
			options: Object.keys(icons),
			mapping: icons,
		},
		className: { table: { disable: true } },
		testId: { table: { disable: true } },
	},
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof meta>;

const boxOf = (element: Element | Range) => {
	const { x, y, width, height } = element.getBoundingClientRect();

	return { x, y, width, height };
};

const sizeOf = (element: Element) => {
	const { width, height } = element.getBoundingClientRect();

	return { width, height };
};

/** The frame of an avatar: the element that draws it. */
const frameOf = (avatar: Element) => avatar.firstElementChild!;

/** The box inside the border of a frame, which a loaded image fills. */
const innerBoxOf = (frame: Element) => {
	const { x, y } = frame.getBoundingClientRect();

	return {
		x: x + frame.clientLeft,
		y: y + frame.clientTop,
		width: frame.clientWidth,
		height: frame.clientHeight,
	};
};

const square = (side: number) => ({ width: side, height: side });

/** The radius of an avatar's corners, in pixels. */
const corner = (avatar: HTMLElement) =>
	Number.parseFloat(getComputedStyle(frameOf(avatar)).borderStartStartRadius);

/**
 * Waits until no image in the story is still loading, and any that loaded
 * late has finished fading in.
 */
const imagesSettled = async (canvasElement: HTMLElement) => {
	await waitFor(() =>
		expect(
			canvasElement.querySelectorAll(`[${IMAGE_STATE}="loading"]`),
		).toHaveLength(0),
	);
	await Promise.all(
		canvasElement
			.getAnimations({ subtree: true })
			.map(({ finished }) => finished),
	);
};

/** Waits until every image in the story has loaded. */
const imagesLoaded = async (canvasElement: HTMLElement) => {
	await imagesSettled(canvasElement);
	await expect(
		canvasElement.querySelectorAll(`[${IMAGE_STATE}="error"]`),
	).toHaveLength(0);
	await expect(
		canvasElement.querySelectorAll(`[${IMAGE_STATE}="loaded"]`).length,
	).toBeGreaterThan(0);
};

/** Starts a caption with a capital, as a sentence does. */
const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** A specimen with its caption beneath it, so a snapshot says what it shows. */
const Specimen = ({
	align = 'center',
	caption,
	children,
	lang,
}: {
	/** `start` for a group, so that stacked groups share one caption edge. */
	align?: 'center' | 'start';
	caption: string;
	children: ReactNode;
	lang?: string;
}) => (
	<FlexStack align={align} gap="2" lang={lang}>
		{children}
		<Text color="secondary" size="p3">
			{caption}
		</Text>
	</FlexStack>
);

/** The people in the list stories: an image, initials, the icon and a long name. */
const PEOPLE: (Pick<AvatarProps, 'initials' | 'src'> & {
	name: string;
	role: string;
})[] = [
	{
		name: NAME,
		role: 'Fleet manager',
		initials: 'JL',
		src: PORTRAIT,
	},
	{ name: 'Priya Natarajan', role: 'Workshop coordinator', initials: 'PN' },
	{ name: 'Sam Okafor', role: 'Driver' },
	{
		name: 'Maximilian Alexander von Hohenzollern-Sigmaringen',
		role: 'Regional operations and compliance lead, Western Australia',
		initials: 'MH',
	},
	{ name: 'Wei Chen', role: 'Driver', initials: 'WC', src: BROKEN },
];

const PeopleList = ({
	children,
	dense = false,
}: {
	children: ReactNode;
	dense?: boolean;
}) => (
	<Box maxWidth="small">
		<FlexStack as="ul" gap={dense ? '2' : '4'}>
			{children}
		</FlexStack>
	</Box>
);

const PersonRow = ({
	avatar,
	name,
	role,
}: {
	avatar: ReactNode;
	name: string;
	role?: string;
}) => (
	<FlexInline as="li" noWrap gap={role ? '3' : '2'} justify="flexStart">
		{avatar}
		<FlexStack gap="none">
			<Text weight={role ? 'semiBold' : undefined}>{name}</Text>
			{role && (
				<Text color="secondary" size="p2">
					{role}
				</Text>
			)}
		</FlexStack>
	</FlexInline>
);

/** The colour behind an image: none until the image has loaded. */
const backdropOf = (avatar: Element) =>
	getComputedStyle(avatar.querySelector('img')!).backgroundColor;

export const Standard: Story = {
	args: { src: PORTRAIT },
	play: ({ canvasElement }) => imagesLoaded(canvasElement),
};

/**
 * The three things an avatar can show: a profile image, initials and an icon.
 */
export const Types: Story = {
	args: { src: PORTRAIT },
	render: (args) => (
		<FlexInline gap="6">
			<Specimen caption="Profile picture">
				<Avatar {...args} type="profilePic" />
			</Specimen>
			<Specimen caption="Initials">
				<Avatar {...args} type="initials" />
			</Specimen>
			<Specimen caption="Icon">
				<Avatar {...args} type="icon" />
			</Specimen>
		</FlexInline>
	),
	play: ({ canvasElement }) => imagesLoaded(canvasElement),
};

/**
 * `small`, `medium` and `large`, each showing an image, initials and an
 * icon. The initials and the icon step up with the frame.
 */
export const Sizes: Story = {
	args: { src: PORTRAIT },
	render: (args) => (
		<FlexInline gap="7" justify="flexEnd">
			{SIZES.map((size) => (
				<Specimen
					key={size}
					align="start"
					caption={sentence(`${size} · ${FRAME_SIZE[size]}px`)}
				>
					<FlexInline gap="3" justify="center">
						{TYPES.map((type) => (
							<Avatar
								key={type}
								{...args}
								size={size}
								type={type}
							/>
						))}
					</FlexInline>
				</Specimen>
			))}
		</FlexInline>
	),
	play: async ({ args, canvas, canvasElement, step }) => {
		await imagesLoaded(canvasElement);

		// A group for each size, each holding an image, initials and an icon.
		const perGroup = TYPES.length;
		const avatars = canvas
			.getAllByRole('img', { name: args.label })
			.map((avatar, index) => ({
				avatar,
				size: SIZES[Math.floor(index / perGroup) % SIZES.length],
				type: TYPES[index % perGroup],
			}));
		const ofType = (type: AvatarType) =>
			avatars.filter((entry) => entry.type === type);

		await expect(avatars.length % (perGroup * SIZES.length)).toBe(0);

		await step('gives every avatar the frame of its size', async () => {
			for (const { avatar, size } of avatars) {
				await expect(sizeOf(avatar)).toEqual(square(FRAME_SIZE[size]));
			}
		});

		await step('fills the frame with the image', async () => {
			for (const { avatar } of ofType('profilePic')) {
				await expect(boxOf(avatar.querySelector('img')!)).toEqual(
					innerBoxOf(frameOf(avatar)),
				);
			}
		});

		await step('steps the initials up with the frame', async () => {
			for (const { avatar, size } of ofType('initials')) {
				const initials = frameOf(avatar).firstElementChild!;

				await expect(
					Number.parseFloat(getComputedStyle(initials).fontSize),
				).toBe(INITIALS_SIZE[size]);
			}
		});

		await step('gives the icon the theme size for the frame', async () => {
			for (const { avatar, size } of ofType('icon')) {
				await expect(sizeOf(avatar.querySelector('svg')!)).toEqual(
					square(ICON_SIZE[size]),
				);
			}
		});
	},
};

/**
 * A circle for people and a square for organisations and items. A `small`
 * square takes a tighter corner than the two larger sizes.
 */
export const Shapes: Story = {
	args: { src: PORTRAIT },
	render: (args) => (
		<FlexInline gap="7" justify="flexEnd">
			{SHAPES.map((shape) => (
				<Specimen key={shape} align="start" caption={sentence(shape)}>
					<FlexStack gap="3">
						{(['profilePic', 'initials'] as const).map((type) => (
							<FlexInline key={type} gap="3" justify="center">
								{SIZES.map((size) => (
									<Avatar
										key={size}
										{...args}
										shape={shape}
										size={size}
										type={type}
									/>
								))}
							</FlexInline>
						))}
					</FlexStack>
				</Specimen>
			))}
		</FlexInline>
	),
	play: async ({ args, canvas, canvasElement, step }) => {
		await imagesLoaded(canvasElement);

		// A group for each shape: every size as an image, then as initials.
		const perGroup = SIZES.length * 2;
		const avatars = canvas.getAllByRole('img', { name: args.label });

		await expect(avatars.length % (perGroup * SHAPES.length)).toBe(0);
		const ofShape = (shape: (typeof SHAPES)[number]) =>
			avatars.filter(
				(_avatar, index) =>
					SHAPES[Math.floor(index / perGroup) % SHAPES.length] ===
					shape,
			);

		await step('rounds a circle all the way', async () => {
			for (const avatar of ofShape('circle')) {
				await expect(corner(avatar)).toBeGreaterThanOrEqual(
					sizeOf(avatar).width / 2,
				);
			}
		});

		await step('gives a square corners that suit its size', async () => {
			const squares = ofShape('square');

			for (const avatar of squares) {
				await expect(corner(avatar)).toBeLessThan(
					sizeOf(avatar).width / 2,
				);
			}

			// Chromatic draws the story once for each theme, and a
			// theme may square every corner off. Within a theme the
			// sizes agree: all rounded, or none.
			for (let first = 0; first < squares.length; first += perGroup) {
				const [small, medium, large] = SIZES.map((_size, index) =>
					corner(squares[first + index]),
				);

				await expect(small).toBeLessThanOrEqual(medium);
				await expect(medium).toBe(large);
				await expect(small === 0).toBe(large === 0);
			}
		});
	},
};

/**
 * `padded` keeps clear space around the frame. The tint here shows the room each
 * avatar takes up, with and without it.
 */
export const Padded: Story = {
	render: (args) => (
		<FlexInline gap="7" justify="flexEnd">
			{[true, false].map((padded) => (
				<Specimen
					key={String(padded)}
					align="start"
					caption={padded ? 'Padded' : 'Not padded'}
				>
					<FlexInline gap="3" justify="center">
						{SIZES.map((size) => (
							<Box
								key={size}
								backgroundColor="infoBackgroundSubtle"
								display="flex"
							>
								<Avatar {...args} padded={padded} size={size} />
							</Box>
						))}
					</FlexInline>
				</Specimen>
			))}
		</FlexInline>
	),
	play: async ({ args, canvas, step }) => {
		// A group of padded avatars, then a group without padding.
		const perGroup = SIZES.length;
		const avatars = canvas.getAllByRole('img', { name: args.label });

		await expect(avatars.length % (perGroup * 2)).toBe(0);

		await step(
			'keeps the frame its size and adds the padding',
			async () => {
				for (const [index, avatar] of avatars.entries()) {
					const size = SIZES[index % perGroup];
					const padded = Math.floor(index / perGroup) % 2 === 0;
					await expect(sizeOf(frameOf(avatar))).toEqual(
						square(FRAME_SIZE[size]),
					);
					await expect(sizeOf(avatar)).toEqual(
						square(
							FRAME_SIZE[size] + (padded ? 2 * PADDING[size] : 0),
						),
					);
				}
			},
		);
	},
};

/**
 * What each image state leaves showing: an image that loaded, a wide image
 * (cropped to fill the frame), a logo with transparent areas (it sits on the
 * page colour, and no fallback shows through), a failed image that fell back
 * to initials, and a failed image with no initials that fell back to the icon.
 *
 * An image that is still loading shows the same fallback as one that failed.
 * No story holds the loading state itself, because an image that loads without
 * the network does not stay loading. The Zero Layout Shift story catches it
 * and measures it.
 */
export const ImageStates: Story = {
	render: (args) => (
		<FlexInline gap="5">
			<Specimen caption="Loaded">
				<Avatar {...args} src={PORTRAIT} />
			</Specimen>
			<Specimen caption="Cropped">
				<Avatar {...args} src={LANDSCAPE} />
			</Specimen>
			<Specimen caption="Transparent">
				<Avatar {...args} src={LOGO} />
			</Specimen>
			<Specimen caption="Failed, initials">
				<Avatar {...args} src={BROKEN} />
			</Specimen>
			<Specimen caption="Failed, icon">
				<Avatar {...args} initials={undefined} src={BROKEN} />
			</Specimen>
		</FlexInline>
	),
	play: async ({ args, canvas, canvasElement, step }) => {
		await imagesSettled(canvasElement);

		const perRow = 5;
		const avatars = canvas.getAllByRole('img', { name: args.label });
		const inColumn = (column: number) =>
			avatars.filter((_avatar, index) => index % perRow === column);

		await expect(avatars.length % perRow).toBe(0);

		await step(
			'fills the frame with a loaded image and shows no fallback',
			async () => {
				for (const avatar of [0, 1, 2].flatMap((column) =>
					inColumn(column),
				)) {
					const frame = frameOf(avatar);
					const image = avatar.querySelector('img')!;

					await expect(avatar).toHaveAttribute(IMAGE_STATE, 'loaded');
					await waitFor(() => expect(frame.children).toHaveLength(1));
					await expect(image).toBeVisible();
					await expect(boxOf(image)).toEqual(innerBoxOf(frame));
					await expect(getComputedStyle(image).objectFit).toBe(
						'cover',
					);
					await expect(backdropOf(avatar)).not.toBe(TRANSPARENT);
				}
			},
		);

		await step(
			'shows the initials in place of a failed image',
			async () => {
				for (const avatar of inColumn(3)) {
					await expect(avatar).toHaveAttribute(IMAGE_STATE, 'error');
					await expect(avatar.querySelector('img')).toBeNull();
					await expect(avatar).toHaveTextContent(args.initials!);
				}
			},
		);

		await step(
			'shows the icon in place of a failed image with no initials',
			async () => {
				for (const avatar of inColumn(4)) {
					await expect(avatar).toHaveAttribute(IMAGE_STATE, 'error');
					await expect(avatar.querySelector('img')).toBeNull();
					await expect(avatar.querySelector('svg')).toBeVisible();
					await expect(avatar).toHaveTextContent('');
				}
			},
		);
	},
};

interface ThumbnailArgs extends AvatarProps {
	/** The accessible name of the organisation. */
	organisationLabel: string;
}

/**
 * A square avatar serves as the DS-2026 Thumbnail: an item or an organisation.
 * Each is shown by an icon that says what it is, and by its image once it has
 * one. The icon is also what shows while the image loads.
 */
export const Thumbnail: StoryObj<ThumbnailArgs> = {
	args: {
		icon: CarIcon,
		initials: undefined,
		label: 'Toyota Hilux',
		organisationLabel: 'Northside Depot',
		shape: 'square',
	},
	render: ({ organisationLabel, ...args }) => (
		<FlexInline gap="7" justify="flexEnd">
			<Specimen align="start" caption="Item">
				<FlexInline gap="3" justify="center">
					{SIZES.map((size) => (
						<Avatar key={size} {...args} size={size} />
					))}
				</FlexInline>
			</Specimen>
			<Specimen align="start" caption="Organisation">
				<FlexInline gap="3" justify="center">
					{SIZES.map((size) => (
						<Avatar
							key={size}
							{...args}
							icon={BuildingIcon}
							label={organisationLabel}
							size={size}
						/>
					))}
				</FlexInline>
			</Specimen>
			<Specimen align="start" caption="With an image">
				<FlexInline gap="3" justify="center">
					{SIZES.map((size) => (
						<Avatar
							key={size}
							{...args}
							icon={BuildingIcon}
							label={organisationLabel}
							size={size}
							src={LOGO}
						/>
					))}
				</FlexInline>
			</Specimen>
		</FlexInline>
	),
};

interface DecorativeArgs extends AvatarProps {
	/** The name written next to the avatar. */
	name: string;
}

/**
 * When the name is written next to the avatar, leave `label` out. The avatar is
 * then hidden from assistive technology and the name is read once.
 */
export const Decorative: StoryObj<DecorativeArgs> = {
	args: {
		label: undefined,
		name: NAME,
		size: 'small',
	},
	render: ({ name, ...args }) => (
		<FlexInline gap="2" justify="center">
			<Avatar {...args} />
			<Text>{name}</Text>
		</FlexInline>
	),
};

/**
 * When the avatar is the only thing that says who it stands for, a `Tooltip`
 * around it shows sighted users the name that `label` gives to assistive
 * technology. The element around the avatar takes focus, so the tooltip is
 * reachable by keyboard, and it hugs the avatar, so the tooltip and the focus
 * ring line up with it.
 */
export const WithTooltip: Story = {
	render: ({ label = '', ...args }) => (
		<Tooltip isOpen alignment={EAlignment.RIGHT} label={label}>
			<Box
				as="span"
				borderRadius="pill"
				className={focusOutlineStyle}
				display="inline-flex"
				tabIndex={0}
			>
				<Avatar {...args} label={label} />
			</Box>
		</Tooltip>
	),
	play: async ({ args, canvas, userEvent }) => {
		await userEvent.tab();
		await expect(
			canvas.getAllByRole('img', { name: args.label })[0].parentElement,
		).toHaveFocus();
	},
};

interface AsAButtonArgs extends AvatarProps {
	/** The accessible name of the button around the avatar. */
	buttonLabel: string;
}

/**
 * An avatar is not interactive. To make one a button or a link, wrap it in
 * that element, name the element and leave the avatar's own `label` out. The
 * focus ring follows the shape of the avatar, and a padded `small` avatar is
 * a 40 pixel target. Hover and pressed feedback belong to the control that
 * does the wrapping, not to the avatar.
 */
export const AsAButton: StoryObj<AsAButtonArgs> = {
	args: {
		buttonLabel: 'Open the account menu for Jordan Lee',
		label: undefined,
		src: PORTRAIT,
	},
	render: ({ buttonLabel, ...args }) => (
		<FlexInline gap="5" justify="flexEnd">
			{(
				[
					['medium', false],
					['small', true],
				] as const
			).map(([size, padded]) => (
				<Specimen
					key={size}
					caption={
						padded
							? `${sentence(size)}, padded · ${FRAME_SIZE[size] + 2 * PADDING[size]}px target`
							: `${sentence(size)} · ${FRAME_SIZE[size]}px target`
					}
				>
					<Box
						aria-label={buttonLabel}
						as="button"
						borderRadius="pill"
						className={focusOutlineStyle}
						display="flex"
						type="button"
					>
						<Avatar {...args} padded={padded} size={size} />
					</Box>
				</Specimen>
			))}
		</FlexInline>
	),
	play: async ({ args, canvas, canvasElement, userEvent, step }) => {
		await imagesLoaded(canvasElement);

		const [medium, small] = canvas.getAllByRole('button', {
			name: args.buttonLabel,
		});

		await step('takes focus from the keyboard', async () => {
			await userEvent.tab();
			await expect(medium).toHaveFocus();
		});

		await step(
			'gives a padded small avatar a 40 pixel target',
			async () => {
				await expect(sizeOf(small)).toEqual(
					square(FRAME_SIZE.small + 2 * PADDING.small),
				);
			},
		);
	},
};

/**
 * The avatar on the surfaces a page is built from. Where the surface matches
 * its fill the avatar reads as an outline, held by its border. An image with
 * transparent areas keeps its own light backdrop on a dark surface.
 */
export const OnSurfaces: Story = {
	render: (args) => (
		<FlexInline gap="5">
			{SURFACES.map(([backgroundColor, caption]) => (
				<Specimen key={backgroundColor} caption={caption}>
					<Box
						backgroundColor={backgroundColor}
						borderRadius="medium"
						padding="4"
					>
						<FlexInline noWrap gap="3">
							<Avatar {...args} src={PORTRAIT} />
							<Avatar {...args} src={LOGO} />
							<Avatar {...args} />
							<Avatar {...args} type="icon" />
						</FlexInline>
					</Box>
				</Specimen>
			))}
		</FlexInline>
	),
	play: ({ canvasElement }) => imagesLoaded(canvasElement),
};

/**
 * An avatar leading each row of a list, with the name and a second line beside
 * it. The names are written out, so the avatars carry no label. The rows mix
 * an image, initials and the icon, and a long name wraps beside its avatar
 * without moving it.
 */
export const InAList: Story = {
	args: { label: undefined },
	render: (args) => (
		<PeopleList>
			{PEOPLE.map(({ name, role, initials, src }) => (
				<PersonRow
					key={name}
					avatar={<Avatar {...args} initials={initials} src={src} />}
					name={name}
					role={role}
				/>
			))}
		</PeopleList>
	),
	play: ({ canvasElement }) => imagesSettled(canvasElement),
};

/**
 * The densest use: `small` avatars on single-line rows, as in a table cell or
 * a list of assignees.
 */
export const DenseList: Story = {
	args: { label: undefined, size: 'small' },
	render: (args) => (
		<PeopleList dense>
			{PEOPLE.map(({ name, initials, src }) => (
				<PersonRow
					key={name}
					avatar={<Avatar {...args} initials={initials} src={src} />}
					name={name}
				/>
			))}
		</PeopleList>
	),
	play: ({ canvasElement }) => imagesSettled(canvasElement),
};

/**
 * An avatar given nothing at all shows the person icon and is hidden from
 * assistive technology.
 */
export const MinimalContent: Story = {
	args: { initials: undefined, label: undefined },
	render: (args) => (
		<FlexInline gap="3" justify="center">
			{SIZES.map((size) => (
				<Avatar key={size} {...args} size={size} testId="minimal" />
			))}
		</FlexInline>
	),
	play: async ({ canvas }) => {
		for (const avatar of canvas.getAllByTestId('minimal')) {
			await expect(avatar).toHaveAttribute('aria-hidden', 'true');
			await expect(avatar.querySelector('svg')).toBeVisible();
			await expect(avatar).toHaveTextContent('');
		}
	},
};

interface LongContentArgs extends AvatarProps {
	/** The widest initials a German caller passes: two capitals with umlauts. */
	germanInitials: string;
	/** A long German accessible name. */
	germanLabel: string;
	/** Two full-width characters, as a Japanese caller passes them. */
	japaneseInitials: string;
	/** A long Japanese accessible name. */
	japaneseLabel: string;
	/** The widest pair of letters in the typeface. */
	widestInitials: string;
	/** The accessible name that goes with the widest initials. */
	widestLabel: string;
	/** Initials with too many characters to draw whole. */
	tooLongInitials: string;
	/** The accessible name that goes with the initials that are too long. */
	tooLongLabel: string;
}

/**
 * The widest pairs of characters fit every frame whole. Initials with more
 * than two characters do not, so the avatar shows the icon in their place and
 * never part of them. A long accessible name is carried whole, since it is
 * never drawn.
 */
export const LongContent: StoryObj<LongContentArgs> = {
	args: {
		germanInitials: 'ÄÖ',
		germanLabel:
			'Geschäftsführerin der Fahrzeugflottenverwaltungsgesellschaft Österreich',
		japaneseInitials: '山田',
		japaneseLabel:
			'株式会社オートグル車両管理サービス 代表取締役社長 山田太郎',
		widestInitials: 'WM',
		widestLabel: 'William Montgomery-Worthington',
		tooLongInitials: 'ÄÖÜẞ',
		tooLongLabel: 'Ärztekammer für Österreich, Überlingen und Straßburg',
	},
	render: ({
		germanInitials,
		germanLabel,
		japaneseInitials,
		japaneseLabel,
		widestInitials,
		widestLabel,
		tooLongInitials,
		tooLongLabel,
		...args
	}) => (
		<FlexInline gap="7" justify="flexEnd">
			{(
				[
					[germanInitials, germanLabel, germanInitials, 'de'],
					[japaneseInitials, japaneseLabel, japaneseInitials, 'ja'],
					[
						widestInitials,
						widestLabel,
						`${widestInitials}, the widest pair`,
						undefined,
					],
					[
						tooLongInitials,
						tooLongLabel,
						`${tooLongInitials}, too long to draw`,
						'de',
					],
				] as const
			).map(([initials, label, caption, lang]) => (
				<Specimen
					key={initials}
					align="start"
					caption={caption}
					lang={lang}
				>
					<FlexInline gap="3" justify="center">
						{SIZES.map((size) => (
							<Avatar
								key={size}
								{...args}
								initials={initials}
								label={label}
								size={size}
							/>
						))}
					</FlexInline>
				</Specimen>
			))}
		</FlexInline>
	),
	play: async ({ args, canvas, step }) => {
		for (const [label, initials] of [
			[args.germanLabel, args.germanInitials],
			[args.japaneseLabel, args.japaneseInitials],
			[args.widestLabel, args.widestInitials],
		]) {
			await step(`draws "${initials}" whole`, async () => {
				// Chromatic draws the story once for each theme, so the
				// sizes repeat in order.
				const avatars = canvas.getAllByRole('img', { name: label });

				await expect(avatars.length % SIZES.length).toBe(0);

				for (const [index, avatar] of avatars.entries()) {
					const size = SIZES[index % SIZES.length];
					const frame = frameOf(avatar);
					const text = avatar.ownerDocument.createRange();
					text.selectNodeContents(frame.firstElementChild!);

					const drawn = text.getBoundingClientRect();
					const inner = innerBoxOf(frame);

					await expect(frame.textContent).toBe(initials);
					await expect(sizeOf(avatar)).toEqual(
						square(FRAME_SIZE[size]),
					);
					// One box means the initials are on one line.
					await expect(text.getClientRects()).toHaveLength(1);
					// Narrower than the frame, so every letter is whole,
					// and centred in it.
					await expect(drawn.width).toBeLessThan(inner.width);
					await expect(
						Math.abs(
							drawn.x +
								drawn.width / 2 -
								(inner.x + inner.width / 2),
						),
					).toBeLessThan(0.5);
				}
			});
		}

		await step(
			`shows the icon in place of "${args.tooLongInitials}"`,
			async () => {
				for (const avatar of canvas.getAllByRole('img', {
					name: args.tooLongLabel,
				})) {
					await expect(avatar).toHaveTextContent('');
					await expect(avatar.querySelector('svg')).toBeVisible();
				}
			},
		);
	},
};

/**
 * Runs through what an avatar promises. Open the Interactions panel to watch
 * the steps.
 */
export const InteractionTest: Story = {
	tags: ['!autodocs', 'skip-themes'],
	// drives behaviour only, and ends on a fallback the Image States story shows
	parameters: { chromatic: { disableSnapshot: true } },
	args: { src: PORTRAIT },
	play: async ({ args, canvas, step }) => {
		const avatar = canvas.getAllByRole('img', { name: args.label })[0];

		await step('is announced as an image with its label', async () => {
			await expect(avatar).toHaveAccessibleName(args.label);
			await expect(avatar).not.toHaveAttribute('aria-hidden');
		});

		await step(
			'shows the image over the whole frame once it has loaded',
			async () => {
				await waitFor(() =>
					expect(avatar).toHaveAttribute(IMAGE_STATE, 'loaded'),
				);

				const image = avatar.querySelector('img')!;

				await expect(image).toBeVisible();
				await expect(boxOf(image)).toEqual(innerBoxOf(frameOf(avatar)));
				await expect(avatar).toHaveTextContent('');
			},
		);

		await step(
			'keeps the image empty to assistive technology',
			async () => {
				await expect(avatar.querySelector('img')).toHaveAttribute(
					'alt',
					'',
				);
				await expect(canvas.getAllByRole('img')).toHaveLength(1);
			},
		);

		await step(
			'falls back to the initials when the image fails',
			async () => {
				await fireEvent.error(avatar.querySelector('img')!);

				// A failure is not urgent, so React answers it a moment
				// later.
				await waitFor(() =>
					expect(avatar).toHaveAttribute(IMAGE_STATE, 'error'),
				);
				await expect(avatar.querySelector('img')).toBeNull();
				await expect(avatar).toHaveTextContent(args.initials!);
			},
		);

		await step('keeps its name after falling back', async () => {
			await expect(
				canvas.getAllByRole('img', { name: args.label })[0],
			).toBe(avatar);
		});
	},
};

interface ZeroLayoutShiftArgs extends AvatarProps {
	/** Text set beside the avatar. */
	caption: string;
	/** Another image that loads. */
	otherSrc: string;
	/** An image that fails to load. */
	brokenSrc: string;
	/** The label of the button that gives the avatar its image. */
	loadLabel: string;
	/** The label of the button that gives the avatar the other image. */
	otherLabel: string;
	/** The label of the button that gives the avatar a broken image. */
	breakLabel: string;
	/** The label of the button that takes the image away. */
	removeLabel: string;
	/** The label of the button that takes the initials away or puts them back. */
	initialsLabel: string;
}

const ImageSwitcher = ({
	caption,
	initials,
	src,
	otherSrc,
	brokenSrc,
	loadLabel,
	otherLabel,
	breakLabel,
	removeLabel,
	initialsLabel,
	...args
}: ZeroLayoutShiftArgs) => {
	// A fragment makes the image new to the browser each time the story
	// mounts. It is then never taken from memory, and the play function
	// always catches it loading.
	const [fresh] = useState(() => `${src}#${Date.now()}`);
	const [current, setCurrent] = useState<string>();
	const [withInitials, setWithInitials] = useState(true);

	const avatar = {
		...args,
		initials: withInitials ? initials : undefined,
		src: current,
	};
	const buttons: [label: string, onClick: () => void][] = [
		[loadLabel, () => setCurrent(fresh)],
		[otherLabel, () => setCurrent(otherSrc)],
		[breakLabel, () => setCurrent(brokenSrc)],
		[removeLabel, () => setCurrent(undefined)],
		[initialsLabel, () => setWithInitials((shown) => !shown)],
	];

	// `withDoubleClicks` lets the play function press a button again without
	// waiting out the guard against double clicks.
	return (
		<Stack space="4">
			<Text as="p">
				<Avatar {...avatar} /> {caption}
			</Text>
			<Box alignItems="baseline" display="flex" gap="2">
				<Avatar {...avatar} />
				<Avatar {...avatar} padded />
				<Text>{caption}</Text>
			</Box>
			<Box display="flex" gap="2">
				<Avatar {...avatar} padded size="small" />
				<Avatar {...avatar} size="medium" />
				<Avatar {...avatar} size="large" />
			</Box>
			<FlexInline gap="2">
				{buttons.map(([label, onClick]) => (
					<Button
						key={label}
						withDoubleClicks
						size="small"
						onClick={onClick}
					>
						{label}
					</Button>
				))}
			</FlexInline>
		</Stack>
	);
};

/**
 * Guards the promise that an avatar changes paint and nothing else. Avatars sit
 * where a change to their box or their baseline would show as movement: in a
 * line of text, in a row aligned by baseline, and in a row that stretches its
 * items. The play function takes them through every image state
 * and both fallbacks, and checks that each avatar, what holds it and what sits
 * beside it stay exactly where they were.
 */
export const ZeroLayoutShift: StoryObj<ZeroLayoutShiftArgs> = {
	tags: ['!autodocs', 'skip-themes'],
	// a measurement: the states it passes through have their own snapshot stories
	parameters: { chromatic: { disableSnapshot: true } },
	args: {
		src: UNSEEN_PORTRAIT,
		otherSrc: LOGO,
		brokenSrc: BROKEN,
		caption: 'Jordan Lee joined the fleet',
		loadLabel: 'Load image',
		otherLabel: 'Load another image',
		breakLabel: 'Break image',
		removeLabel: 'Remove image',
		initialsLabel: 'Toggle initials',
	},
	render: (args) => <ImageSwitcher {...args} />,
	play: async ({ args, canvas, userEvent, step }) => {
		const avatars = canvas.getAllByRole('img', { name: args.label });
		const button = (name: string) =>
			canvas.getAllByRole('button', { name })[0];

		// The text set after the first avatar, on the same line.
		const caption = avatars[0].ownerDocument.createRange();
		caption.selectNode(avatars[0].nextSibling!);

		const measured = [
			caption,
			...avatars
				.flatMap((avatar) => [
					avatar,
					frameOf(avatar),
					avatar.parentElement,
					avatar.nextElementSibling,
				])
				.filter((element) => element !== null),
		];
		const boxes = () => measured.map((element) => boxOf(element));
		const images = () =>
			avatars.map((avatar) => avatar.querySelector('img'));
		const sources = () =>
			images().map((image) => image?.getAttribute('src'));
		const states = () =>
			avatars.map((avatar) => avatar.getAttribute(IMAGE_STATE));
		const every = <Value,>(value: Value) => avatars.map(() => value);
		const atRest = boxes();

		await step('starts on its fallback, with no image', async () => {
			await expect(states()).toEqual(every(null));
			await expect(avatars[0]).toHaveTextContent(args.initials!);
		});

		await step('is not stretched by the row it sits in', async () => {
			const [small, medium, large] = avatars.slice(-SIZES.length);

			await expect(sizeOf(small)).toEqual(
				square(FRAME_SIZE.small + 2 * PADDING.small),
			);
			await expect(sizeOf(medium)).toEqual(square(FRAME_SIZE.medium));
			await expect(sizeOf(large)).toEqual(square(FRAME_SIZE.large));
		});

		await step('holds every box while the image loads', async () => {
			// A load event cannot arrive before this function next waits
			// on a timer, so reading at once catches the image loading.
			await fireEvent.click(button(args.loadLabel));
			const statesAtOnce = states();
			const boxesAtOnce = boxes();
			const backdropsAtOnce = avatars.map((avatar) => backdropOf(avatar));

			await expect(statesAtOnce).toEqual(every('loading'));
			await expect(boxesAtOnce).toEqual(atRest);
			// No backdrop yet, so the fallback shows beneath the image.
			await expect(backdropsAtOnce).toEqual(every(TRANSPARENT));
			await expect(avatars[0]).toHaveTextContent(args.initials!);

			for (const source of sources()) {
				await expect(source).toContain(args.src);
			}
		});

		// Held for the rest of the story, so the browser keeps the image.
		const firstImages = images();

		await step('holds every box once the image has loaded', async () => {
			await waitFor(() => expect(states()).toEqual(every('loaded')));
			await expect(boxes()).toEqual(atRest);
		});

		await step(
			'holds every box when another image takes its place',
			async () => {
				await fireEvent.click(button(args.otherLabel));
				const boxesAtOnce = boxes();

				await expect(boxesAtOnce).toEqual(atRest);
				await expect(sources()).toEqual(every(args.otherSrc));

				await waitFor(() => expect(states()).toEqual(every('loaded')));
				await expect(boxes()).toEqual(atRest);
			},
		);

		await step('holds every box when the image fails', async () => {
			await fireEvent.click(button(args.breakLabel));
			const boxesAtOnce = boxes();

			await expect(boxesAtOnce).toEqual(atRest);

			await waitFor(() => expect(states()).toEqual(every('error')));
			await expect(boxes()).toEqual(atRest);
		});

		await step(
			'holds every box when the fallback changes to the icon and back',
			async () => {
				await userEvent.click(button(args.initialsLabel));

				await expect(avatars[0]).toHaveTextContent('');
				await expect(boxes()).toEqual(atRest);

				await userEvent.click(button(args.initialsLabel));

				await expect(avatars[0]).toHaveTextContent(args.initials!);
				await expect(boxes()).toEqual(atRest);
			},
		);

		await step(
			'shows an image the browser already holds without its fallback first',
			async () => {
				await userEvent.click(button(args.removeLabel));
				await expect(states()).toEqual(every(null));

				for (const image of firstImages) {
					await expect(image?.complete).toBe(true);
				}

				// The first image again. The browser holds it, so it is
				// complete as soon as it is mounted.
				await fireEvent.click(button(args.loadLabel));
				const statesAtOnce = states();

				await expect(statesAtOnce).toEqual(every('loaded'));
				await expect(boxes()).toEqual(atRest);
			},
		);

		await step('holds every box when the image is taken away', async () => {
			await userEvent.click(button(args.removeLabel));

			await expect(states()).toEqual(every(null));
			await expect(boxes()).toEqual(atRest);
		});
	},
};

/** The opacity transitions running on an element. */
const fadesOn = (element: Element) =>
	element
		.getAnimations()
		.filter(
			(animation) =>
				animation instanceof CSSTransition &&
				animation.transitionProperty === 'opacity',
		);

/**
 * An image that arrives after the avatar is drawn fades in over the fallback;
 * one the browser already holds is simply there. The frame does not move.
 * Under reduced motion neither fades.
 */
export const ImageFadeInteractionTest: StoryObj<{ late: string }> = {
	name: 'Interaction Test: image fade',
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { chromatic: { disableSnapshot: true } },
	args: { late: 'Late image' },
	render: function Render({ late }) {
		const [shown, setShown] = useState(0);
		// An image no other render has drawn, so the browser has not got it.
		const [src] = useState(() =>
			UNSEEN_PORTRAIT.replace(
				encodeURIComponent('</svg>'),
				encodeURIComponent(`<desc>${Math.random()}</desc></svg>`),
			),
		);
		return (
			<FlexInline gap="4">
				{shown > 0 ? (
					<Avatar label={late} src={src} type="profilePic" />
				) : null}
				{shown > 1 ? (
					<Avatar label="Cached image" src={src} type="profilePic" />
				) : null}
				{/* Last, so nothing it does can move the avatars. */}
				<Button
					size="small"
					withDoubleClicks
					onClick={() => setShown(shown + 1)}
				>
					Show image
				</Button>
			</FlexInline>
		);
	},
	play: async ({ args, canvas, canvasElement, step, userEvent }) => {
		const reduced = globalThis.matchMedia(
			'(prefers-reduced-motion: reduce)',
		).matches;
		const show = canvas.getAllByRole('button', { name: 'Show image' })[0];
		const targetOf = (fade: Animation) =>
			(fade.effect as KeyframeEffect | null)?.target;
		// Listening before the avatar mounts catches a fade however soon the
		// image arrives.
		const fades: Animation[] = [];
		// Every frame of an image's fade, from the one it begins on, and
		// those on which the fallback was not under the image.
		const frames = { sampled: 0, empty: 0 };
		const sampleUnder = (image: HTMLImageElement, fade: Animation) => {
			if (fade.playState !== 'running') return;
			frames.sampled += 1;
			if (image.parentElement?.querySelector('svg') == null)
				frames.empty += 1;
			requestAnimationFrame(() => sampleUnder(image, fade));
		};
		const onRun = (event: TransitionEvent) => {
			if (event.propertyName !== 'opacity') return;
			const target = event.target as Element;
			const started = fadesOn(target).filter(
				(fade) => !fades.includes(fade),
			);
			if (target instanceof HTMLImageElement)
				for (const fade of started) sampleUnder(target, fade);
			fades.push(...started);
		};
		canvasElement.addEventListener('transitionrun', onRun);

		await step('a late image fades in over the fallback', async () => {
			await userEvent.click(show);
			const [late] = await canvas.findAllByRole('img', {
				name: args.late,
			});
			const frame = frameOf(late);
			const before = frame.getBoundingClientRect().toJSON();
			await waitFor(() =>
				expect(late).toHaveAttribute(IMAGE_STATE, 'loaded'),
			);
			const image = late.querySelector('img')!;
			// The fallback stays under the image for every frame of its
			// fade, so the frame is never empty, and goes once the image
			// covers it.
			await Promise.all(fadesOn(image).map(({ finished }) => finished));
			await expect(frames.sampled > 0).toBe(!reduced);
			await expect(frames.empty).toBe(0);
			await waitFor(() => expect(frame.querySelector('svg')).toBeNull());
			await expect(
				fades.filter((fade) => targetOf(fade) === image),
			).toHaveLength(reduced ? 0 : 1);
			// It starts clear, so it never covers part of the fallback.
			for (const fade of fades)
				await expect(
					(fade.effect as KeyframeEffect).getKeyframes()[0].opacity,
				).toBe('0');
			await expect(getComputedStyle(image).opacity).toBe('1');
			await expect(frame.getBoundingClientRect().toJSON()).toEqual(
				before,
			);
		});

		await step('an image the browser holds is simply there', async () => {
			fades.length = 0;
			await userEvent.click(show);
			const [cached] = await canvas.findAllByRole('img', {
				name: 'Cached image',
			});
			await expect(cached).toHaveAttribute(IMAGE_STATE, 'loaded');
			const image = cached.querySelector('img')!;
			await expect(fadesOn(image)).toHaveLength(0);
			await expect(
				fades.filter((fade) => targetOf(fade) === image),
			).toHaveLength(0);
			await expect(getComputedStyle(image).opacity).toBe('1');
			canvasElement.removeEventListener('transitionrun', onRun);
		});
	},
};
