import { CarIcon, WrenchIcon } from '@autoguru/icons';
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import React, { useState, type ComponentProps } from 'react';
import { expect, fn, waitFor } from 'storybook/test';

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
- The heading is the card's accessible name and the description (plus any
  custom \`trailing\` content) is its accessible description, so a screen reader
  hears a short name first rather than the whole card run together.
- The card holds no other interactive content. \`media\` and \`trailing\` are
  for icons, images, badges and text — never a link, button or input.
- Every state occupies the same box: hover, focus, pressed and disabled change
  colour and shadow only, and the media slot is a fixed square.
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
	title: 'Components/ActionCard',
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
 * With `href` the card is a link. The heading names it, the description
 * describes it, and the default chevron signals that it leads somewhere.
 */
export const Standard: Story = {
	play: async ({ canvas, canvasElement, step }) => {
		await step('renders one link named by its heading', async () => {
			const link = canvas.getAllByRole('link', { name: COPY.heading })[0];

			await expect(link).toHaveAttribute('href', COPY.href);
			await expect(link).toHaveAccessibleDescription(COPY.description);
		});

		await step('leaves the chevron unmirrored left-to-right', async () => {
			const chevron = cardsIn(canvasElement)[0].lastElementChild!;

			await expect(getComputedStyle(chevron).transform).toBe('none');
		});
	},
};

/**
 * With `onClick` the card is a button — for an action that does not navigate.
 */
export const AsButton: Story = {
	args: {
		...EXPORT_COPY,
		href: undefined,
		onClick: fn(),
	},
	play: async ({ args, canvas, userEvent, step }) => {
		await step('renders one button and runs its action', async () => {
			const button = canvas.getAllByRole('button', {
				name: EXPORT_COPY.heading,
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
 * image that is still loading take up the same room. It is decorative: the
 * heading already names the card.
 */
export const WithMedia: Story = {
	args: {
		media: <Icon icon={CarIcon} size="large" />,
	},
};

/**
 * An image fills the media square and is cropped to it, whatever size it
 * arrives at, so the card reserves the same room before it loads.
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

/** The description is optional. The card keeps its height without one. */
export const HeadingOnly: Story = {
	args: {
		description: undefined,
	},
};

/**
 * Anything passed as `trailing` replaces the chevron and joins the card's
 * accessible description — here a count the caller has already formatted.
 */
export const CustomTrailing: Story = {
	args: {
		...SERVICING_COPY,
		media: <Icon icon={WrenchIcon} size="large" />,
	},
	play: async ({ canvas, step }) => {
		await step('adds the trailing content to the description', async () => {
			const link = canvas.getAllByRole('link', {
				name: SERVICING_COPY.heading,
			})[0];

			await expect(link).toHaveAccessibleDescription(
				`${SERVICING_COPY.description} ${SERVICING_COPY.trailing}`,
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
	args: {
		as: RouterLink,
	},
	play: async ({ canvas, step }) => {
		await step('renders through the router link, fully wired', async () => {
			const link = canvas.getAllByRole('link', { name: COPY.heading })[0];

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
	args: {
		as: <RouterLink className={ROUTER_LINK_CLASS} hrefLang="en-AU" />,
	},
	play: async ({ canvas, canvasElement, step }) => {
		await step('keeps the element’s own props and class', async () => {
			const link = canvas.getAllByRole('link', { name: COPY.heading })[0];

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
 * followed, and is still announced as a link that is unavailable.
 */
export const Disabled: Story = {
	args: {
		isDisabled: true,
	},
	play: async ({ canvas, canvasElement, step }) => {
		await step('is an unavailable link with nowhere to go', async () => {
			const link = canvas.getAllByRole('link', { name: COPY.heading })[0];

			await expect(link).toHaveAttribute(ARIA_DISABLED, 'true');
			await expect(link).toHaveAttribute('data-disabled');
			await expect(link).not.toHaveAttribute('href');

			link.focus();
			await expect(link).not.toHaveFocus();
		});

		await step('does not answer to hover or press', async () => {
			const card = cardsIn(canvasElement)[0];
			const look = () => {
				const { backgroundColor, borderTopColor } =
					getComputedStyle(card);

				return { backgroundColor, borderTopColor };
			};
			const disabled = look();

			card.dataset.hover = '';
			card.dataset.pressed = '';
			await expect(look()).toEqual(disabled);
			// The shadow fades in, so its opacity alone would still read as
			// hidden a moment after it began to show; a fade under way would
			// be listed here.
			await expect(card.getAnimations({ subtree: true })).toHaveLength(0);
			await expect(getComputedStyle(card, '::after').opacity).toBe('0');

			delete card.dataset.hover;
			delete card.dataset.pressed;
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
			const link = canvas.getAllByRole('link', { name: COPY.heading })[0];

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
				name: EXPORT_COPY.heading,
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
 * pattern already matches. The border darkens and a shadow fades in.
 */
export const Hover: Story = {
	tags: ['!autodocs'],
	args: { media: WithMedia.args?.media },
	play: async ({ canvasElement, step }) => {
		const cards = cardsIn(canvasElement);
		const resting = getComputedStyle(cards[0]).borderTopColor;

		for (const card of cards) card.dataset.hover = '';

		await step('darkens the border and shows the shadow', async () => {
			await expect(getComputedStyle(cards[0]).borderTopColor).not.toBe(
				resting,
			);
			await waitFor(() =>
				expect(getComputedStyle(cards[0], '::after').opacity).toBe('1'),
			);
		});
	},
};

/**
 * The pressed state, held open with `data-pressed`. The shadow drops away and
 * the background tints, so a press reads differently from a hover.
 */
export const Pressed: Story = {
	tags: ['!autodocs'],
	args: { media: WithMedia.args?.media },
	play: async ({ canvasElement, step }) => {
		const cards = cardsIn(canvasElement);
		const resting = getComputedStyle(cards[0]).backgroundColor;

		// Hover first, and wait for its shadow: pressing from rest would
		// find the shadow already absent and prove nothing.
		for (const card of cards) card.dataset.hover = '';

		await step('starts from a hovered card with its shadow', async () => {
			await waitFor(() =>
				expect(getComputedStyle(cards[0], '::after').opacity).toBe('1'),
			);
		});

		for (const card of cards) card.dataset.pressed = '';

		await step('tints the background and drops the shadow', async () => {
			await expect(getComputedStyle(cards[0]).backgroundColor).not.toBe(
				resting,
			);
			await waitFor(() =>
				expect(getComputedStyle(cards[0], '::after').opacity).toBe('0'),
			);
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

/**
 * Nothing spills: the copy and the trailing content wrap inside their own
 * boxes, the card stays inside its container and the trailing slot stays
 * inside the card.
 */
const expectContained = async (canvasElement: HTMLElement) => {
	const card = cardsIn(canvasElement)[0];
	const container = card.parentElement!;
	const trailing = card.lastElementChild!;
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

/**
 * German compounds are the long-word case: the copy wraps, breaking inside a
 * word where it has to, and the card grows taller rather than wider.
 */
export const LongCopyGerman: Story = {
	globals: NARROW_VIEWPORT,
	args: {
		heading:
			'Fahrzeugwartungsverlaufsübersicht und Kraftstoffverbrauchsauswertung',
		description:
			'Kraftfahrzeughaftpflichtversicherungen und Hauptuntersuchungstermine für den gesamten Fuhrpark anzeigen und verwalten',
		media: <Icon icon={CarIcon} size="large" />,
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
		media: <Icon icon={CarIcon} size="large" />,
	},
	play: async ({ canvasElement, step }) => {
		await canvasElement.ownerDocument.fonts.ready;

		await step(WRAPS_INSIDE, async () => {
			await expectContained(canvasElement);
		});
	},
};

/**
 * `trailing` is meant for something short. When it is not, it stops at a
 * third of the card and wraps, so the copy keeps the larger share.
 */
export const LongTrailing: Story = {
	globals: NARROW_VIEWPORT,
	args: {
		heading: 'Wartung',
		description: 'Buchungen, die auf Ihre Freigabe warten',
		media: <Icon icon={WrenchIcon} size="large" />,
		trailing: 'Genehmigung durch die Fuhrparkleitung erforderlich',
	},
	play: async ({ canvasElement, step }) => {
		await canvasElement.ownerDocument.fonts.ready;

		await step(WRAPS_INSIDE, async () => {
			await expectContained(canvasElement);
		});

		await step('leaves the copy the larger share', async () => {
			const trailing = cardsIn(canvasElement)[0].lastElementChild!;
			const copy = trailing.previousElementSibling!;

			await expect(trailing.getBoundingClientRect().width).toBeLessThan(
				copy.getBoundingClientRect().width,
			);
		});
	},
};

/**
 * Trailing content that cannot wrap is cut off at the slot's edge rather than
 * running over the card's padding and out of it.
 */
export const TrailingClipped: Story = {
	tags: ['!autodocs'],
	globals: NARROW_VIEWPORT,
	args: {
		...LongTrailing.args,
		trailing: (
			<Text wrap="nowrap">
				Genehmigung durch die Fuhrparkleitung erforderlich
			</Text>
		),
	},
	play: async ({ canvasElement, step }) => {
		await canvasElement.ownerDocument.fonts.ready;

		await step('is cut off inside the card', async () => {
			const card = cardsIn(canvasElement)[0];
			const slot = card.lastElementChild!;
			const cardBox = card.getBoundingClientRect();
			const slotBox = slot.getBoundingClientRect();

			await expect(slot.scrollWidth).toBeGreaterThan(slot.clientWidth);

			// Midway across the card's padding, past the slot: the card
			// itself is there, not the text that would otherwise cross it.
			await expect(
				canvasElement.ownerDocument.elementFromPoint(
					(slotBox.right + cardBox.right) / 2,
					(slotBox.top + slotBox.bottom) / 2,
				),
			).toBe(card);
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
			const chevron = cardsIn(canvasElement)[0].lastElementChild!;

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
 * its heading, operable by keyboard, and inert when disabled.
 */
export const InteractionTest: Story = {
	tags: ['!autodocs', 'skip-themes'],
	render: () => (
		<Stack space="3">
			<ActionCard
				heading={INTERACTION_COPY.link.heading}
				description={INTERACTION_COPY.link.description}
				media={<Icon icon={WrenchIcon} size="large" />}
				trailing={INTERACTION_COPY.link.trailing}
				href={INTERACTION_COPY.link.href}
			/>
			<ActionCard
				heading={INTERACTION_COPY.button.heading}
				description={INTERACTION_COPY.button.description}
				media={<Icon icon={CarIcon} size="large" />}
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
			name: INTERACTION_COPY.link.heading,
		})[0];
		const button = canvas.getAllByRole('button', {
			name: INTERACTION_COPY.button.heading,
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

		await step('the heading names it; the rest describes it', async () => {
			await expect(link).toHaveAccessibleName(
				INTERACTION_COPY.link.heading,
			);
			await expect(link).toHaveAccessibleDescription(
				`${INTERACTION_COPY.link.description} ${INTERACTION_COPY.link.trailing}`,
			);
			await expect(button).toHaveAccessibleName(
				INTERACTION_COPY.button.heading,
			);
			await expect(button).toHaveAccessibleDescription(
				INTERACTION_COPY.button.description,
			);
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
 * rest, hover, pressed, focus and disabled and must occupy the same box in
 * each; the cards under it — heading only, no chevron, a button that is
 * disabled along with the first — must match its size, so a row of mixed cards
 * keeps one height.
 *
 * It runs under `yarn test:a11y` in a real browser, because jsdom has no
 * layout to measure.
 */
export const ZeroLayoutShift: Story = {
	tags: ['!autodocs', 'skip-themes'],
	args: {
		description: ZERO_SHIFT_COPY.description,
		media: <Icon icon={CarIcon} size="large" />,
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
		});

		await step('pressed keeps the box', async () => {
			card().dataset.pressed = '';
			await expect(boxOf(card())).toEqual(resting);
			delete card().dataset.pressed;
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
