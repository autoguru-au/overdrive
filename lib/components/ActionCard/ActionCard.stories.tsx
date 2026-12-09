import {
	CarIcon,
	DownloadSimpleIcon,
	ChartBarIcon,
	InvoiceIcon,
	UsersIcon,
	WrenchIcon,
} from '@autoguru/icons';
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import React, { useState, type ComponentProps } from 'react';
import { expect, fn, waitFor, within } from 'storybook/test';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

import { ActionCard, type ActionCardProps } from './ActionCard';

const GUIDE = `
\`ActionCard\` is a card that is **one link or one button**: a heading, with
optional supporting copy, media before it and a chevron after it. Use it for a
list of places to go or things to do, where the whole row is the target.

- Pass \`href\` to navigate — the card renders an anchor, or your router's link
  through \`as\`. Pass \`onClick\` to act — the card renders a button. Never
  both.
- The card's accessible name is everything it shows: the heading, then the
  description, then any custom \`trailing\` content. The name holds the visible
  label (WCAG 2.5.3), so someone using speech input can say any of it. Put
  what matters most in the heading, as it is heard first.
- The card holds no other interactive content. \`media\` and \`trailing\` are
  for icons, images, badges and text — never a link, button or input.
- Every state occupies the same box: hover, pressed, focus and disabled change
  colour, outline and cursor only, and the media slot is a fixed square. On
  hover and focus the chevron moves a step the way it points, unless the user
  asks for less motion.
- \`trailing\` is for something short: a count, a status. It sits beside the
  copy while the copy keeps half the room, and moves beneath it, on the copy's
  leading edge, when there is not room for both, so it is always shown in full.
- The default chevron says the card leads somewhere. A button card that acts
  in place reads better with an icon for its action in \`trailing\`.
- The component carries no copy of its own. Everything a user reads is passed
  in, already translated.
`;

const CARD_SELECTOR = '[data-od-component="action-card"]';

/** The copy most stories share, passed in through `args`. */
const COPY = {
	heading: 'Vehicles',
	description: 'View and manage the vehicles in your fleet',
	href: '#vehicles',
};

/** The copy the button stories share. */
const EXPORT_COPY = {
	heading: 'Export report',
	description: 'Download this month’s servicing costs as a spreadsheet',
};

/** The copy the trailing-content stories share. */
const SERVICING_COPY = {
	heading: 'Servicing',
	description: 'Bookings that need your approval',
	trailing: '3 due',
	href: '#servicing',
};

const ARIA_DISABLED = 'aria-disabled';

/**
 * The accessible name of a card: all the copy it shows, in reading order. The
 * media and the default chevron are decorative and add nothing to it.
 */
const nameOf = ({
	heading,
	description,
	trailing,
}: {
	heading: string;
	description?: string;
	trailing?: string;
}) => [heading, description, trailing].filter(Boolean).join(' ');

/** An image source that never loads, and asks the network for nothing. */
const BROKEN_IMAGE = 'data:image/png;base64,';

/**
 * A stand-in photo that needs no network: a 4:3 drawing with no size of its
 * own, so the browser would lay it out far larger than the media square.
 */
const THUMBNAIL =
	"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Crect width='4' height='3' fill='teal'/%3E%3Ccircle cx='2' cy='1.5' r='1' fill='white'/%3E%3C/svg%3E";

/**
 * Typed on its own rather than inline in `meta`: an inline decorator is
 * inferred against the link and button props together, which no args satisfy.
 */
const withReadingWidth: Decorator = (story) => (
	<Box maxWidth="small">{story()}</Box>
);

/**
 * The narrowest viewport the design system supports, by its Storybook
 * name. Chromatic captures every story at this width as well.
 */
const NARROW_VIEWPORT = { viewport: { value: 'mobile1' } };

/**
 * What trails the copy in a card: the chevron, or custom `trailing` content.
 * It closes the column that follows the media, after the copy.
 */
const trailingOf = (card: Element) => card.lastElementChild!.lastElementChild!;

/** Every card the story rendered, in document order. */
const cardsIn = (canvasElement: HTMLElement) =>
	// eslint-disable-next-line unicorn/prefer-spread -- the build target does not down-level NodeList iteration
	Array.from(canvasElement.querySelectorAll<HTMLElement>(CARD_SELECTOR));

const round = (value: number) => Math.round(value * 100) / 100;

/** The box a card occupies, rounded so sub-pixel noise does not read as a shift. */
const boxOf = (element: Element) => {
	const { x, y, width, height } = element.getBoundingClientRect();

	return {
		x: round(x),
		y: round(y),
		width: round(width),
		height: round(height),
	};
};

const meta = {
	title: 'Components/Action Card',
	component: ActionCard,
	tags: ['new'],
	parameters: {
		docs: {
			description: { component: GUIDE },
		},
	},
	decorators: [withReadingWidth],
	args: { ...COPY },
	argTypes: {
		as: { control: false },
		media: { control: false },
		trailing: { control: false },
		className: { table: { disable: true } },
		testId: { table: { disable: true } },
	},
} satisfies Meta<typeof ActionCard>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * With `href` the card is a link. Its copy names it, heading first, and the
 * default chevron signals that it leads somewhere.
 */
export const Standard: Story = {
	play: async ({ canvas, canvasElement, step }) => {
		await step('renders one link named by its copy', async () => {
			const link = canvas.getAllByRole('link', { name: nameOf(COPY) })[0];

			await expect(link).toHaveAttribute('href', COPY.href);
			await expect(link).not.toHaveAttribute('aria-labelledby');
			await expect(link).not.toHaveAttribute('aria-describedby');
		});

		await step('leaves the chevron unmirrored left-to-right', async () => {
			const chevron = trailingOf(cardsIn(canvasElement)[0]);

			await expect(getComputedStyle(chevron).transform).toBe('none');
		});
	},
};

/**
 * With `onClick` the card is a button — for an action that does not navigate.
 * The chevron says a card leads somewhere, so this one passes an icon for its
 * action as `trailing` instead.
 */
export const AsButton: Story = {
	args: {
		...EXPORT_COPY,
		href: undefined,
		onClick: fn(),
		trailing: <Icon icon={DownloadSimpleIcon} size="medium" />,
	},
	play: async ({ args, canvas, userEvent, step }) => {
		await step('renders one button and runs its action', async () => {
			const button = canvas.getAllByRole('button', {
				name: nameOf(EXPORT_COPY),
			})[0];

			await userEvent.click(button);
			await expect(args.onClick).toHaveBeenCalledTimes(1);

			// Leave the story at rest, so its snapshot is not the focus state.
			button.blur();
		});
	},
};

/**
 * `media` sits in a fixed square before the copy, so an icon and an
 * image that is still loading take up the same room. An icon sits on a
 * tinted tile, which gives it the same box and the same leading edge as an
 * image. It is decorative: the copy already names the card.
 */
export const WithMedia: Story = {
	args: {
		media: <Icon icon={CarIcon} size="medium" />,
	},
};

/**
 * An image fills the media square and is cropped to it, whatever size it
 * arrives at. The tinted tile sits behind it, so the card shows the same
 * square before the image loads.
 */
export const WithImage: Story = {
	args: {
		media: <img alt="" src={THUMBNAIL} />,
	},
	play: async ({ canvasElement, step }) => {
		await step('the image fills the fixed square', async () => {
			const image = cardsIn(canvasElement)[0].querySelector('img')!;
			const square = boxOf(image.parentElement!);

			await expect(boxOf(image)).toEqual(square);
			await expect(square.width).toBe(square.height);
		});
	},
};

/**
 * An image that has not arrived, or never will, leaves the tinted tile in its
 * place: the square keeps its size and the copy keeps its leading edge.
 */
export const ImageUnavailable: Story = {
	args: {
		media: <img alt="" src={BROKEN_IMAGE} />,
	},
	play: async ({ canvasElement, step }) => {
		await step('the tile holds the square', async () => {
			const card = cardsIn(canvasElement)[0];
			const tile = card.querySelector('img')!.parentElement!;
			const square = boxOf(tile);

			await expect(square.width).toBe(square.height);
			await expect(square.width).toBeGreaterThan(0);
			await expect(getComputedStyle(tile).backgroundColor).not.toBe(
				getComputedStyle(card).backgroundColor,
			);
		});
	},
};

/**
 * The least a card can hold: a heading. The description is optional, and the
 * card keeps its height without one.
 */
export const MinimalContent: Story = {
	args: {
		description: undefined,
	},
};

/**
 * Anything passed as `trailing` replaces the chevron and ends the card's
 * accessible name — here a count the caller has already formatted.
 */
export const CustomTrailing: Story = {
	args: {
		...SERVICING_COPY,
		media: <Icon icon={WrenchIcon} size="medium" />,
	},
	play: async ({ canvas, step }) => {
		await step('adds the trailing content to the name', async () => {
			const link = canvas.getAllByRole('link')[0];

			await expect(link).toHaveAccessibleName(
				`${SERVICING_COPY.heading} ${SERVICING_COPY.description} ${SERVICING_COPY.trailing}`,
			);
		});
	},
};

/** `trailing={null}` removes the chevron and puts nothing in its place. */
export const NoTrailing: Story = {
	args: {
		trailing: null,
	},
};

/** The sections of a fleet account, as the list story shows them. */
const SECTIONS = [
	{ ...COPY, icon: CarIcon },
	{ ...SERVICING_COPY, icon: WrenchIcon },
	{
		heading: 'Drivers',
		description: 'Licences, contact details and assigned vehicles',
		href: '#drivers',
		icon: UsersIcon,
	},
	{
		heading: 'Invoices',
		description: 'Download statements and pay what is owing',
		href: '#invoices',
		icon: InvoiceIcon,
	},
	{
		heading: 'Reports',
		description: 'Servicing costs and downtime by vehicle',
		href: '#reports',
		icon: ChartBarIcon,
	},
];

/**
 * The card's usual home, and its densest: a list of places to go. Each row is
 * one target. The media tiles share a leading edge, the headings a second,
 * and a count takes the chevron's place on the row that has one. Rows whose
 * copy takes the same number of lines share one height.
 */
export const InAList: Story = {
	render: () => (
		<Stack as="ul" space="2">
			{SECTIONS.map(({ icon, ...section }) => (
				<ActionCard
					key={section.href}
					{...section}
					media={<Icon icon={icon} size="medium" />}
				/>
			))}
		</Stack>
	),
	play: async ({ canvas, canvasElement, step }) => {
		await canvasElement.ownerDocument.fonts.ready;

		// The first copy: the visual runs render the story once per theme
		const list = canvas.getAllByRole('list')[0];

		await step('is a list of one link per row', async () => {
			await expect(within(list).getAllByRole('listitem')).toHaveLength(
				SECTIONS.length,
			);
			await expect(within(list).getAllByRole('link')).toHaveLength(
				SECTIONS.length,
			);
		});

		await step('every row shares one height', async () => {
			const [first, ...rest] = cardsIn(list).map(
				(card) => boxOf(card).height,
			);

			for (const height of rest) await expect(height).toBe(first);
		});
	},
};

/**
 * A stand-in for a router's link component. A real one would intercept the
 * click and navigate on the client.
 */
const RouterLink = ({ children, ...props }: ComponentProps<'a'>) => (
	<a data-router-link {...props}>
		{children}
	</a>
);

/**
 * `as` renders the link through a router's link component so navigation
 * stays on the client. Pass the component itself, or an element when the
 * router needs props of its own — `as={<Link to="/vehicles" />}`.
 */
export const WithRouterLink: Story = {
	tags: ['!autodocs'],
	args: {
		as: RouterLink,
	},
	play: async ({ canvas, step }) => {
		await step('renders through the router link, fully wired', async () => {
			const link = canvas.getAllByRole('link', { name: nameOf(COPY) })[0];

			await expect(link).toHaveAttribute('data-router-link');
			await expect(link).toHaveAttribute('href', COPY.href);
			await expect(link).toHaveAttribute(
				'data-od-component',
				'action-card',
			);
		});
	},
};

const ROUTER_LINK_CLASS = 'router-link';

/**
 * The element form of `as`, for a router link that takes props of its own —
 * a destination in `to`, say. The element keeps them, and its class names
 * are merged with the card's.
 */
export const WithRouterLinkElement: Story = {
	tags: ['!autodocs'],
	args: {
		as: <RouterLink className={ROUTER_LINK_CLASS} hrefLang="en-AU" />,
	},
	play: async ({ canvas, canvasElement, step }) => {
		await step('keeps the element’s own props and class', async () => {
			const link = canvas.getAllByRole('link', { name: nameOf(COPY) })[0];

			await expect(link).toHaveAttribute('hreflang', 'en-AU');
			await expect(link).toHaveAttribute('href', COPY.href);
			await expect(link).toHaveClass(ROUTER_LINK_CLASS);
			await expect(link).toBe(cardsIn(canvasElement)[0]);
			await expect(getComputedStyle(link).display).toBe('flex');
		});
	},
};

/**
 * A disabled link card drops its `href`, so it cannot be focused or
 * followed, and is still announced as a link that is unavailable. It recedes:
 * the lightest fill, a muted border and muted copy.
 */
export const Disabled: Story = {
	args: {
		isDisabled: true,
		media: <Icon icon={CarIcon} size="medium" />,
	},
	play: async ({ canvas, canvasElement, step }) => {
		await step('is an unavailable link with nowhere to go', async () => {
			const link = canvas.getAllByRole('link', { name: nameOf(COPY) })[0];

			await expect(link).toHaveAttribute(ARIA_DISABLED, 'true');
			await expect(link).toHaveAttribute('data-disabled');
			await expect(link).not.toHaveAttribute('href');

			link.focus();
			await expect(link).not.toHaveFocus();
		});

		await step('does not answer to hover', async () => {
			const card = cardsIn(canvasElement)[0];
			const look = () => {
				const { backgroundColor, borderTopColor } =
					getComputedStyle(card);

				return { backgroundColor, borderTopColor };
			};
			const disabled = look();

			// The colours ease between states, and a read taken as a
			// transition starts still gives the old colour. With the easing
			// off, a card that did answer to hover would show it at once.
			card.style.transition = 'none';
			card.dataset.hover = '';
			await expect(look()).toEqual(disabled);

			delete card.dataset.hover;
			card.style.transition = '';
		});
	},
};

/**
 * A disabled card mutes an image as it mutes its copy: drained of colour and
 * faded, so a photograph is not the loudest thing on a card that is
 * unavailable.
 */
export const DisabledWithImage: Story = {
	args: {
		isDisabled: true,
		media: <img alt="" src={THUMBNAIL} />,
	},
	play: async ({ canvasElement, step }) => {
		await step('the image loses its colour', async () => {
			const image = cardsIn(canvasElement)[0].querySelector('img')!;

			await expect(getComputedStyle(image).filter).toBe('grayscale(1)');
		});
	},
};

/**
 * A disabled card sets the router link aside and renders a plain anchor, so
 * the router has nothing to navigate with. It keeps the class names of an
 * `as` element, so a layout class there holds the card's box.
 */
export const DisabledWithRouterLink: Story = {
	tags: ['!autodocs'],
	args: {
		as: <RouterLink className={ROUTER_LINK_CLASS} />,
		isDisabled: true,
	},
	play: async ({ canvas, step }) => {
		await step('renders a plain, unavailable anchor', async () => {
			const link = canvas.getAllByRole('link', { name: nameOf(COPY) })[0];

			await expect(link).not.toHaveAttribute('data-router-link');
			await expect(link).not.toHaveAttribute('href');
			await expect(link).toHaveAttribute(ARIA_DISABLED, 'true');
			await expect(link).toHaveClass(ROUTER_LINK_CLASS);
		});
	},
};

/** A disabled button card is natively disabled. */
export const DisabledButton: Story = {
	args: {
		...AsButton.args,
		isDisabled: true,
	},
	play: async ({ args, canvas, userEvent, step }) => {
		await step('cannot be activated', async () => {
			const button = canvas.getAllByRole('button', {
				name: nameOf(EXPORT_COPY),
			})[0];

			await expect(button).toBeDisabled();
			await expect(button).toHaveAttribute('data-disabled');
			await userEvent.click(button);
			await expect(args.onClick).not.toHaveBeenCalled();
		});
	},
};

/**
 * The hover state, held open. `:hover` cannot be set from an arg, so the
 * story sets `data-hover` — the attribute the shared `selectors.hover`
 * pattern already matches. The background tints and the border darkens, as
 * on an interactive `FilterChip`, and the chevron moves a step the way it
 * points — unless the user asks for less motion, when it stays put.
 */
export const Hover: Story = {
	tags: ['!autodocs'],
	args: { media: WithMedia.args?.media },
	play: async ({ canvasElement, step }) => {
		const cards = cardsIn(canvasElement);
		const { backgroundColor, borderTopColor } = getComputedStyle(cards[0]);

		for (const card of cards) card.dataset.hover = '';

		await step('tints the background and darkens the border', async () => {
			// The colours ease in, so wait for them to move.
			await waitFor(() =>
				expect(getComputedStyle(cards[0]).backgroundColor).not.toBe(
					backgroundColor,
				),
			);
			await waitFor(() =>
				expect(getComputedStyle(cards[0]).borderTopColor).not.toBe(
					borderTopColor,
				),
			);
		});

		await step('nudges the chevron, where motion is welcome', async () => {
			const chevron = trailingOf(cards[0]);
			const allowsMotion =
				canvasElement.ownerDocument.defaultView!.matchMedia(
					'(prefers-reduced-motion: no-preference)',
				).matches;

			await waitFor(() =>
				expect(getComputedStyle(chevron).transform).toBe(
					allowsMotion ? 'matrix(1, 0, 0, 1, 4, 0)' : 'none',
				),
			);
		});
	},
};

/**
 * Pressed is a step darker than hover, the card and its tile both, so a
 * click or a tap is answered before the page moves on. The story holds the
 * state through `data-pressed`, which the card styles as it does `:active`.
 */
export const Pressed: Story = {
	tags: ['!autodocs'],
	args: { media: WithMedia.args?.media },
	play: async ({ canvasElement, step }) => {
		const card = cardsIn(canvasElement)[0];
		const resting = boxOf(card);
		const restingFill = getComputedStyle(card).backgroundColor;

		card.dataset.pressed = '';

		await step('darkens the card and keeps its box', async () => {
			await waitFor(() =>
				expect(getComputedStyle(card).backgroundColor).not.toBe(
					restingFill,
				),
			);
			await expect(boxOf(card)).toEqual(resting);
		});
	},
};

/**
 * The keyboard focus ring, held open with `data-focus-visible`. It is the
 * shared `focusOutlineStyle`, drawn as an outline so it takes up no room.
 *
 * Shown on a button card on purpose: a button's reset removes its outline, so
 * the ring here can only come from the card's own styles.
 */
export const Focus: Story = {
	tags: ['!autodocs'],
	args: { ...AsButton.args, media: WithMedia.args?.media },
	play: async ({ canvasElement, step }) => {
		const cards = cardsIn(canvasElement);

		await step('has no outline at rest', async () => {
			await expect(getComputedStyle(cards[0]).outlineStyle).toBe('none');
		});

		for (const card of cards) card.dataset.focusVisible = '';

		await step('draws a solid outline when focused', async () => {
			await expect(getComputedStyle(cards[0]).outlineStyle).toBe('solid');
		});
	},
};

const WRAPS_INSIDE = 'wraps inside the card';
const TRUNCATED_TRAILING =
	'Genehmigung durch die Flottenleitung und die Buchhaltung bis zum Monatsende erforderlich';

/**
 * Nothing spills: the copy and the trailing content wrap inside their own
 * boxes, the card stays inside its container and the trailing slot stays
 * inside the card.
 */
const expectContained = async (canvasElement: HTMLElement) => {
	const card = cardsIn(canvasElement)[0];
	const container = card.parentElement!;
	const trailing = trailingOf(card);
	const copy = trailing.previousElementSibling!;

	for (const element of [
		copy,
		copy.firstElementChild!,
		copy.lastElementChild!,
		trailing,
	]) {
		await expect(element.scrollWidth).toBeLessThanOrEqual(
			element.clientWidth,
		);
	}

	const cardBox = card.getBoundingClientRect();
	const containerBox = container.getBoundingClientRect();
	const trailingBox = trailing.getBoundingClientRect();

	await expect(cardBox.left).toBeGreaterThanOrEqual(containerBox.left);
	await expect(cardBox.right).toBeLessThanOrEqual(containerBox.right);
	await expect(trailingBox.left).toBeGreaterThanOrEqual(cardBox.left);
	await expect(trailingBox.right).toBeLessThanOrEqual(cardBox.right);
};

/** Marks a story's copy as German, as a page in that language is. */
const inGerman: Decorator = (story) => <div lang="de">{story()}</div>;

/**
 * German compounds are the long-word case: the copy wraps, breaking inside a
 * word where it has to, and the card grows taller rather than wider. The
 * story marks its copy as German, so a browser with a German dictionary
 * breaks each compound at a syllable, with a hyphen.
 */
export const LongCopyGerman: Story = {
	globals: NARROW_VIEWPORT,
	decorators: [inGerman],
	args: {
		heading:
			'Fahrzeugwartungsverlaufsübersicht und Kraftstoffverbrauchsauswertung',
		description:
			'Kraftfahrzeughaftpflichtversicherungen und Hauptuntersuchungstermine für den gesamten Fuhrpark anzeigen und verwalten',
		media: <Icon icon={CarIcon} size="medium" />,
	},
	play: async ({ canvasElement, step }) => {
		await canvasElement.ownerDocument.fonts.ready;

		await step(WRAPS_INSIDE, async () => {
			await expectContained(canvasElement);
		});
	},
};

/** Japanese has no spaces to break on; the copy still wraps inside the card. */
export const LongCopyJapanese: Story = {
	globals: NARROW_VIEWPORT,
	args: {
		heading: '車両メンテナンス履歴と燃料消費量の概要を確認する',
		description:
			'フリート全体の整備記録、点検スケジュール、修理費用の内訳を表示して管理します。車両ごとの詳細なレポートもダウンロードできます。',
		media: <Icon icon={CarIcon} size="medium" />,
	},
	play: async ({ canvasElement, step }) => {
		await canvasElement.ownerDocument.fonts.ready;

		await step(WRAPS_INSIDE, async () => {
			await expectContained(canvasElement);
		});
	},
};

/**
 * `trailing` is meant for something short. When it is not, and the card has
 * no room for it beside the copy's half, it moves beneath the copy, on the
 * copy's leading edge, and is shown in full: no word is cut and nothing is
 * squeezed into a sliver. On a wider card the same status sits beside the
 * copy.
 */
export const LongTrailing: Story = {
	globals: NARROW_VIEWPORT,
	decorators: [inGerman],
	args: {
		heading: 'Wartung',
		description: 'Buchungen, die auf Ihre Freigabe warten',
		media: <Icon icon={WrenchIcon} size="medium" />,
		trailing: 'Noch 3 Tage bis zur Frist',
	},
	play: async ({ canvasElement, step }) => {
		await canvasElement.ownerDocument.fonts.ready;

		await step(WRAPS_INSIDE, async () => {
			await expectContained(canvasElement);
		});

		await step('shows the trailing content in full', async () => {
			const trailing = trailingOf(cardsIn(canvasElement)[0]);

			await expect(trailing.scrollWidth).toBeLessThanOrEqual(
				trailing.clientWidth,
			);
		});

		await step(
			'is beside the copy or beneath it, never over it',
			async () => {
				const trailing = trailingOf(cardsIn(canvasElement)[0]);
				const copy = trailing.previousElementSibling!;
				const trailingBox = trailing.getBoundingClientRect();
				const copyBox = copy.getBoundingClientRect();

				const isBeneath = trailingBox.top >= copyBox.bottom - 1;

				await expect(
					trailingBox.left >= copyBox.right - 1 || isBeneath,
				).toBe(true);

				// Beneath, it starts on the copy's leading edge.
				await expect(
					!isBeneath ||
						Math.abs(trailingBox.left - copyBox.left) <= 1,
				).toBe(true);
			},
		);
	},
};

/**
 * Trailing content that cannot wrap and is wider than the whole card ends in
 * an ellipsis at the card's edge rather than running out of it. This is the
 * last resort: most of it stays readable, and the card's accessible name
 * still holds it in full.
 */
export const TrailingTruncated: Story = {
	tags: ['!autodocs'],
	globals: NARROW_VIEWPORT,
	decorators: [inGerman],
	args: {
		...LongTrailing.args,
		trailing: (
			<Text size="3" wrap="nowrap">
				{TRUNCATED_TRAILING}
			</Text>
		),
	},
	play: async ({ canvas, canvasElement, step }) => {
		await canvasElement.ownerDocument.fonts.ready;

		await step('ends in an ellipsis inside the card', async () => {
			const card = cardsIn(canvasElement)[0];
			const slot = trailingOf(card);
			const cardBox = card.getBoundingClientRect();
			const slotBox = slot.getBoundingClientRect();

			await expect(slot.scrollWidth).toBeGreaterThan(slot.clientWidth);
			await expect(getComputedStyle(slot).textOverflow).toBe('ellipsis');

			// Midway across the card's padding, past the slot: the card
			// itself is there, not the text that would otherwise cross it.
			await expect(
				canvasElement.ownerDocument.elementFromPoint(
					(slotBox.right + cardBox.right) / 2,
					(slotBox.top + slotBox.bottom) / 2,
				),
			).toBe(card);
		});

		await step('keeps the whole of it in the name', async () => {
			await expect(canvas.getAllByRole('link')[0]).toHaveAccessibleName(
				`Wartung Buchungen, die auf Ihre Freigabe warten ${TRUNCATED_TRAILING}`,
			);
		});
	},
};

/**
 * Under a right-to-left direction the layout mirrors through logical
 * properties and the default chevron flips to point the way the card leads.
 */
export const RightToLeft: Story = {
	tags: ['!autodocs'],
	args: { media: WithMedia.args?.media },
	decorators: [
		(Story) => (
			<div dir="rtl">
				<Story />
			</div>
		),
	],
	play: async ({ canvasElement, step }) => {
		await step('mirrors the default chevron', async () => {
			const chevron = trailingOf(cardsIn(canvasElement)[0]);

			await expect(getComputedStyle(chevron).transform).toBe(
				'matrix(-1, 0, 0, 1, 0, 0)',
			);
		});
	},
};

const INTERACTION_COPY = {
	link: SERVICING_COPY,
	button: EXPORT_COPY,
	disabledLink: { heading: 'Invoices', href: '#invoices' },
	disabledButton: { heading: 'Archive fleet' },
} as const;

const onExport = fn();
const onArchive = fn();

/**
 * Covers what the card promises: one interactive element per card, named by
 * its copy, operable by keyboard, and inert when disabled.
 */
export const InteractionTest: Story = {
	// Drives one set of cards; a copy per theme would only repeat the checks.
	tags: ['!autodocs', 'skip-themes'],
	render: () => (
		<Stack space="3">
			<ActionCard
				heading={INTERACTION_COPY.link.heading}
				description={INTERACTION_COPY.link.description}
				media={<Icon icon={WrenchIcon} size="medium" />}
				trailing={INTERACTION_COPY.link.trailing}
				href={INTERACTION_COPY.link.href}
			/>
			<ActionCard
				heading={INTERACTION_COPY.button.heading}
				description={INTERACTION_COPY.button.description}
				media={<Icon icon={CarIcon} size="medium" />}
				onClick={onExport}
			/>
			<ActionCard
				heading={INTERACTION_COPY.disabledLink.heading}
				href={INTERACTION_COPY.disabledLink.href}
				isDisabled
			/>
			<ActionCard
				heading={INTERACTION_COPY.disabledButton.heading}
				onClick={onArchive}
				isDisabled
			/>
		</Stack>
	),
	play: async ({ canvas, canvasElement, userEvent, step }) => {
		onExport.mockClear();
		onArchive.mockClear();

		const link = canvas.getAllByRole('link', {
			name: nameOf(INTERACTION_COPY.link),
		})[0];
		const button = canvas.getAllByRole('button', {
			name: nameOf(INTERACTION_COPY.button),
		})[0];
		const disabledLink = canvas.getAllByRole('link', {
			name: INTERACTION_COPY.disabledLink.heading,
		})[0];
		const disabledButton = canvas.getAllByRole('button', {
			name: INTERACTION_COPY.disabledButton.heading,
		})[0];

		await step('each card is exactly one link or button', async () => {
			const cards = cardsIn(canvasElement);

			await expect(cards).toHaveLength(4);
			for (const card of cards) {
				await expect(card.matches('a, button')).toBe(true);
				await expect(
					card.querySelectorAll(
						'a, button, input, select, textarea, summary, [tabindex], [role="button"], [role="link"]',
					),
				).toHaveLength(0);
			}
		});

		await step('its name is all the copy it shows', async () => {
			await expect(link).toHaveAccessibleName(
				`${INTERACTION_COPY.link.heading} ${INTERACTION_COPY.link.description} ${INTERACTION_COPY.link.trailing}`,
			);
			await expect(button).toHaveAccessibleName(
				`${INTERACTION_COPY.button.heading} ${INTERACTION_COPY.button.description}`,
			);

			for (const card of [link, button]) {
				await expect(card).not.toHaveAttribute('aria-labelledby');
				await expect(card).not.toHaveAttribute('aria-describedby');
				await expect(card).toHaveAccessibleDescription('');
			}
		});

		await step('media and the chevron are decorative', async () => {
			await expect(button.firstElementChild).toHaveAttribute(
				'aria-hidden',
				'true',
			);
			await expect(
				button.lastElementChild!.querySelector('svg'),
			).toHaveAttribute('aria-hidden', 'true');
		});

		await step('the link card carries its destination', async () => {
			await expect(link).toHaveAttribute(
				'href',
				INTERACTION_COPY.link.href,
			);
		});

		await step('both are reached by keyboard, in order', async () => {
			link.focus();
			await expect(link).toHaveFocus();
			await userEvent.tab();
			await expect(button).toHaveFocus();
		});

		await step(
			'the button card runs on Enter, Space and click',
			async () => {
				await userEvent.keyboard('{Enter}');
				await expect(onExport).toHaveBeenCalledTimes(1);
				await userEvent.keyboard(' ');
				await expect(onExport).toHaveBeenCalledTimes(2);
				await userEvent.click(button);
				await expect(onExport).toHaveBeenCalledTimes(3);
			},
		);

		await step('disabled cards are skipped and inert', async () => {
			await expect(disabledLink).toHaveAttribute(ARIA_DISABLED, 'true');
			await expect(disabledLink).not.toHaveAttribute('href');
			await expect(disabledButton).toBeDisabled();

			button.focus();
			await userEvent.tab();
			await expect(disabledLink).not.toHaveFocus();
			await expect(disabledButton).not.toHaveFocus();

			await userEvent.click(disabledButton);
			await expect(onArchive).not.toHaveBeenCalled();

			// Leave the story at rest, so its snapshot is not a focus state.
			button.blur();
		});
	},
};

/**
 * Kept short so no line wraps, even at the narrowest viewport: the shared
 * height this story checks holds only while each line of copy fits.
 */
const ZERO_SHIFT_COPY = {
	toggle: 'Toggle disabled',
	description: 'Cars, utes and vans',
	headingOnly: 'Drivers',
	action: 'Export',
	actionDescription: 'As a spreadsheet',
} as const;

const ZeroLayoutShiftHarness = (args: ActionCardProps) => {
	const [isDisabled, setIsDisabled] = useState(false);

	return (
		<Stack space="3">
			<ActionCard {...args} isDisabled={isDisabled} />
			<ActionCard heading={ZERO_SHIFT_COPY.headingOnly} href="#drivers" />
			<ActionCard
				heading={ZERO_SHIFT_COPY.headingOnly}
				href="#drivers"
				trailing={null}
			/>
			<ActionCard
				heading={ZERO_SHIFT_COPY.action}
				description={ZERO_SHIFT_COPY.actionDescription}
				onClick={onExport}
				isDisabled={isDisabled}
			/>
			<Button
				withDoubleClicks
				onClick={() => setIsDisabled((value) => !value)}
			>
				{ZERO_SHIFT_COPY.toggle}
			</Button>
		</Stack>
	);
};

/**
 * A regression guard for zero layout shift. The first card is driven through
 * rest, hover, focus and disabled and must occupy the same box in
 * each; the cards under it — heading only, no chevron, a button that is
 * disabled along with the first — must match its size, so a row of mixed cards
 * keeps one height.
 *
 * It runs under `bun run test:a11y` in a real browser, because jsdom has no
 * layout to measure.
 */
export const ZeroLayoutShift: Story = {
	// Finds cards by position in the canvas, so it needs one copy, not one per
	// theme.
	tags: ['!autodocs', 'skip-themes'],
	args: {
		description: ZERO_SHIFT_COPY.description,
		media: <Icon icon={CarIcon} size="medium" />,
	},
	render: (args) => <ZeroLayoutShiftHarness {...args} />,
	play: async ({ canvas, canvasElement, userEvent, step }) => {
		await canvasElement.ownerDocument.fonts.ready;

		const card = () => cardsIn(canvasElement)[0];
		const toggle = canvas.getAllByRole('button', {
			name: ZERO_SHIFT_COPY.toggle,
		})[0];
		const buttonCard = () => cardsIn(canvasElement)[3];
		const resting = boxOf(card());
		const restingButton = boxOf(buttonCard());

		await step('hover keeps the box', async () => {
			await userEvent.hover(card());
			card().dataset.hover = '';
			await expect(boxOf(card())).toEqual(resting);
			delete card().dataset.hover;
			await userEvent.unhover(card());
		});

		await step('focus keeps the box', async () => {
			card().focus();
			card().dataset.focusVisible = '';
			await expect(card()).toHaveFocus();
			await expect(boxOf(card())).toEqual(resting);
			delete card().dataset.focusVisible;
		});

		await step(
			'disabled keeps the box, and so does re-enabling',
			async () => {
				await userEvent.click(toggle);
				await waitFor(() =>
					expect(card()).toHaveAttribute(ARIA_DISABLED, 'true'),
				);
				await expect(buttonCard()).toBeDisabled();
				await expect(boxOf(card())).toEqual(resting);
				await expect(boxOf(buttonCard())).toEqual(restingButton);

				await userEvent.click(toggle);
				await waitFor(() =>
					expect(card()).not.toHaveAttribute(ARIA_DISABLED),
				);
				await expect(boxOf(card())).toEqual(resting);
				await expect(boxOf(buttonCard())).toEqual(restingButton);

				// Leave the story at rest, so its snapshot is not a focus state.
				toggle.blur();
			},
		);

		await step('every slot combination shares one size', async () => {
			for (const other of cardsIn(canvasElement).slice(1)) {
				const box = boxOf(other);

				await expect(box.width).toBe(resting.width);
				await expect(box.height).toBe(resting.height);
			}
		});
	},
};
