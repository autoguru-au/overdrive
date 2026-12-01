import { BuildingIcon, CarIcon, UserIcon } from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, fireEvent, waitFor } from 'storybook/test';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { FlexInline } from '../Flex/FlexInline';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

import { Avatar, type AvatarProps } from './Avatar';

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
name and its locale are known and pass the result: one or two letters, or a
single full-width character. Anything wider than the frame is clipped.

## Size, shape and padding

| \`size\` | Frame | \`padded\` adds |
| --- | --- | --- |
| \`small\` | 24 | 8 on each side |
| \`medium\` *(default)* | 48 | 12 on each side |
| \`large\` | 64 | 16 on each side |

\`shape="circle"\` is for people. \`shape="square"\` is for organisations and
items, and is meant to serve as the DS-2026 Thumbnail.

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
element and name the element.
`;

const SIZES = ['small', 'medium', 'large'] as const;
const SHAPES = ['circle', 'square'] as const;
const FRAME_SIZE = { small: 24, medium: 48, large: 64 };
const PADDING = { small: 8, medium: 12, large: 16 };
const ICON_SIZE = { small: 16, medium: 32, large: 32 };
const INITIALS_SIZE = { small: 12, medium: 24, large: 32 };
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
	title: 'Primitives/Avatar',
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
		label: 'Jordan Lee',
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

/** Waits until no image in the story is still loading. */
const imagesSettled = (canvasElement: HTMLElement) =>
	waitFor(() =>
		expect(
			canvasElement.querySelectorAll(`[${IMAGE_STATE}="loading"]`),
		).toHaveLength(0),
	);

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

/** The colour behind an image: none until the image has loaded. */
const backdropOf = (avatar: Element) =>
	getComputedStyle(avatar.querySelector('img')!).backgroundColor;

export const Standard: Story = {};

/**
 * The three things an avatar can show: a profile image, initials and an icon.
 */
export const Types: Story = {
	args: { src: PORTRAIT },
	render: (args) => (
		<FlexInline gap="4" justify="center">
			<Avatar {...args} type="profilePic" />
			<Avatar {...args} type="initials" />
			<Avatar {...args} type="icon" />
		</FlexInline>
	),
	play: ({ canvasElement }) => imagesLoaded(canvasElement),
};

/**
 * `small`, `medium` and `large`. The initials step up with the frame, and the
 * icon takes the theme's icon sizes (medium and large share one).
 */
export const Sizes: Story = {
	args: { src: PORTRAIT },
	render: (args) => (
		<Stack space="4">
			{(['profilePic', 'initials', 'icon'] as const).map((type) => (
				<FlexInline key={type} gap="4" justify="center">
					{SIZES.map((size) => (
						<Avatar key={size} {...args} size={size} type={type} />
					))}
				</FlexInline>
			))}
		</Stack>
	),
	play: async ({ args, canvas, canvasElement, step }) => {
		await imagesLoaded(canvasElement);

		// A row of images, a row of initials and a row of icons, each in
		// every size.
		const perRow = SIZES.length;
		const avatars = canvas.getAllByRole('img', { name: args.label });
		const inRow = (row: number) =>
			avatars
				.map((avatar, index) => ({
					avatar,
					size: SIZES[index % perRow],
					row: Math.floor(index / perRow) % 3,
				}))
				.filter((entry) => entry.row === row);

		await expect(avatars.length % (perRow * 3)).toBe(0);

		await step('gives every avatar the frame of its size', async () => {
			for (const [index, avatar] of avatars.entries()) {
				await expect(sizeOf(avatar)).toEqual(
					square(FRAME_SIZE[SIZES[index % perRow]]),
				);
			}
		});

		await step('fills the frame with the image', async () => {
			for (const { avatar } of inRow(0)) {
				await expect(boxOf(avatar.querySelector('img')!)).toEqual(
					innerBoxOf(frameOf(avatar)),
				);
			}
		});

		await step('steps the initials up with the frame', async () => {
			for (const { avatar, size } of inRow(1)) {
				const initials = frameOf(avatar).firstElementChild!;

				await expect(
					Number.parseFloat(getComputedStyle(initials).fontSize),
				).toBe(INITIALS_SIZE[size]);
			}
		});

		await step('gives the icon the theme size for the frame', async () => {
			for (const { avatar, size } of inRow(2)) {
				await expect(sizeOf(avatar.querySelector('svg')!)).toEqual(
					square(ICON_SIZE[size]),
				);
			}
		});
	},
};

/**
 * A circle for people and a square for organisations and items. The corners of
 * a square `small` avatar are tighter than those of the two larger sizes.
 */
export const Shapes: Story = {
	args: { src: PORTRAIT },
	render: (args) => (
		<Stack space="4">
			{SHAPES.map((shape) => (
				<FlexInline key={shape} gap="4" justify="center">
					{SIZES.map((size) => (
						<Avatar
							key={size}
							{...args}
							shape={shape}
							size={size}
							type="initials"
						/>
					))}
					{SIZES.map((size) => (
						<Avatar
							key={size}
							{...args}
							shape={shape}
							size={size}
						/>
					))}
				</FlexInline>
			))}
		</Stack>
	),
	play: async ({ args, canvas, canvasElement, step }) => {
		await imagesLoaded(canvasElement);

		// Each row holds every size twice, and the rows alternate between
		// the shapes.
		const perRow = SIZES.length * 2;
		const avatars = canvas.getAllByRole('img', { name: args.label });

		await expect(avatars.length % (perRow * SHAPES.length)).toBe(0);
		const ofShape = (shape: (typeof SHAPES)[number]) =>
			avatars.filter(
				(_avatar, index) =>
					SHAPES[Math.floor(index / perRow) % SHAPES.length] ===
					shape,
			);

		await step('rounds a circle all the way', async () => {
			for (const avatar of ofShape('circle')) {
				await expect(corner(avatar)).toBeGreaterThanOrEqual(
					sizeOf(avatar).width / 2,
				);
			}
		});

		await step(
			'gives a square small corners, tighter at small',
			async () => {
				const squares = ofShape('square');
				const [small, medium, large] = SIZES.map((_size, index) =>
					corner(squares[index]),
				);

				for (const avatar of squares) {
					await expect(corner(avatar)).toBeLessThan(
						sizeOf(avatar).width / 2,
					);
				}

				await expect(small).toBeLessThanOrEqual(medium);
				await expect(medium).toBe(large);
				// A theme may square every corner off. Where it rounds
				// them, small is the tighter.
				await expect(small === medium).toBe(medium === 0);
			},
		);
	},
};

/**
 * `padded` keeps clear space around the frame. The outlines here show the room
 * each avatar takes up, with and without it.
 */
export const Padded: Story = {
	render: (args) => (
		<Stack space="4">
			{[true, false].map((padded) => (
				<FlexInline key={String(padded)} gap="4" justify="center">
					{SIZES.map((size) => (
						<Box
							key={size}
							borderColor="default"
							borderStyle="solid"
							borderWidth="1"
							display="flex"
						>
							<Avatar {...args} padded={padded} size={size} />
						</Box>
					))}
				</FlexInline>
			))}
		</Stack>
	),
	play: async ({ args, canvas, step }) => {
		// A row of padded avatars, then a row without padding.
		const perRow = SIZES.length;
		const avatars = canvas.getAllByRole('img', { name: args.label });

		await expect(avatars.length % (perRow * 2)).toBe(0);

		await step(
			'keeps the frame its size and adds the padding',
			async () => {
				for (const [index, avatar] of avatars.entries()) {
					const size = SIZES[index % perRow];
					const padded = Math.floor(index / perRow) % 2 === 0;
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

interface ThumbnailArgs extends AvatarProps {
	/** The accessible name of the organisation. */
	organisationLabel: string;
}

/**
 * A square avatar serves as the DS-2026 Thumbnail: an item or an organisation,
 * shown by its image or by an icon that says what it is.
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
		<FlexInline gap="4" justify="center">
			{SIZES.map((size) => (
				<Avatar key={size} {...args} size={size} />
			))}
			<Avatar {...args} icon={BuildingIcon} label={organisationLabel} />
		</FlexInline>
	),
};

/**
 * What each image state leaves showing. From left to right: an image that
 * loaded, a wide image (cropped to fill the frame), an image with transparent
 * areas (it gets a plain backdrop, and no fallback shows through), a failed
 * image that fell back to initials, and a failed image with no initials that
 * fell back to the icon.
 *
 * While an image is still loading, the fallback shows beneath it. No story
 * holds that state, because an image that loads without the network does not
 * stay loading. The Zero Layout Shift story catches it and measures it.
 */
export const ImageStates: Story = {
	render: (args) => (
		<FlexInline gap="4" justify="center">
			<Avatar {...args} src={PORTRAIT} />
			<Avatar {...args} src={LANDSCAPE} />
			<Avatar {...args} src={LOGO} />
			<Avatar {...args} src={BROKEN} />
			<Avatar {...args} initials={undefined} src={BROKEN} />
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
					await expect(frame.children).toHaveLength(1);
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
		name: 'Jordan Lee',
		size: 'small',
	},
	render: ({ name, ...args }) => (
		<FlexInline gap="2" justify="center">
			<Avatar {...args} />
			<Text>{name}</Text>
		</FlexInline>
	),
};

interface LongCopyArgs extends AvatarProps {
	/** Initials as a German caller might pass them: too many letters. */
	germanInitials: string;
	/** A long German accessible name. */
	germanLabel: string;
	/** Initials as a Japanese caller might pass them: a whole name. */
	japaneseInitials: string;
	/** A long Japanese accessible name. */
	japaneseLabel: string;
}

/**
 * Initials longer than the frame stay on one line and are clipped, evenly on
 * both sides, and never widen it. A long accessible name is carried whole,
 * since it is never drawn.
 */
export const LongCopy: StoryObj<LongCopyArgs> = {
	args: {
		germanInitials: 'ÄÖÜẞ',
		germanLabel:
			'Geschäftsführerin der Fahrzeugflottenverwaltungsgesellschaft Österreich',
		japaneseInitials: '山田太郎',
		japaneseLabel:
			'株式会社オートグル車両管理サービス 代表取締役社長 山田太郎',
	},
	render: ({
		germanInitials,
		germanLabel,
		japaneseInitials,
		japaneseLabel,
		...args
	}) => (
		<Stack space="4">
			<FlexInline gap="4" justify="center" lang="de">
				{SIZES.map((size) => (
					<Avatar
						key={size}
						{...args}
						initials={germanInitials}
						label={germanLabel}
						size={size}
					/>
				))}
			</FlexInline>
			<FlexInline gap="4" justify="center" lang="ja">
				{SIZES.map((size) => (
					<Avatar
						key={size}
						{...args}
						initials={japaneseInitials}
						label={japaneseLabel}
						size={size}
					/>
				))}
			</FlexInline>
		</Stack>
	),
	play: async ({ args, canvas, step }) => {
		for (const [label, initials] of [
			[args.germanLabel, args.germanInitials],
			[args.japaneseLabel, args.japaneseInitials],
		]) {
			await step(`clips "${label}" to a square frame`, async () => {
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
					const clip = boxOf(frame);

					// Every letter is still there, as the caller gave it.
					await expect(frame.textContent).toBe(initials);

					await expect(sizeOf(avatar)).toEqual(
						square(FRAME_SIZE[size]),
					);
					// One box means the initials are on one line.
					await expect(text.getClientRects()).toHaveLength(1);
					await expect(getComputedStyle(frame).overflow).toBe(
						'hidden',
					);
					// Wider than the frame, and cut by the same amount on
					// each side.
					await expect(drawn.width).toBeGreaterThan(clip.width);
					await expect(
						Math.abs(
							drawn.x +
								drawn.width / 2 -
								(clip.x + clip.width / 2),
						),
					).toBeLessThan(0.5);
				}
			});
		}
	},
};

/**
 * Runs through what an avatar promises. Open the Interactions panel to watch
 * the steps.
 */
export const InteractionTest: Story = {
	tags: ['!autodocs', 'skip-themes'],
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
