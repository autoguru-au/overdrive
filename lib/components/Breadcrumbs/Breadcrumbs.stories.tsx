import { CaretRightIcon } from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState, type MouseEventHandler } from 'react';
import { expect, fn, userEvent, waitFor } from 'storybook/test';

import { Icon } from '../Icon/Icon';

import { BreadcrumbItem, Breadcrumbs } from './Breadcrumbs';

const GUIDE = `
Breadcrumbs show where a page sits in a hierarchy and link back to each of its
ancestors. Put the trail above the page heading.

## Anatomy

A \`nav\` landmark holding an ordered list. Each \`BreadcrumbItem\` is a link to an
ancestor, except the one marked \`current\`: that is plain text carrying
\`aria-current="page"\`. Links take TextLink's linked-text
appearance (\`variant="primary"\`): underlined in every state, so they do not
rely on colour to stand apart from plain text. A crumb with neither \`href\` nor \`onClick\` is plain text
too, for a level that has no page of its own.

Separators are decorative and hidden from assistive technology. The default is
a slash; pass \`separator\` for anything else.

## One line, always

The trail never wraps and always reserves the same height. When it does not
fit, the crumbs between the first and the last truncate first, each down to an
ellipsis. The first and the current crumb give up room only once the middle
has none left, and then together.

Hovering a truncated crumb, or moving keyboard focus to it, gives it as much of
the line as the others can spare. A crumb that is plain text, the current page
included, takes keyboard focus only while it is truncated: it is a tab stop
when there is more to read and none when it fits. Touch has no hover, so keep
the current page's name in the page heading as well.

No crumb gets narrower than 24px, so a link stays a usable target. That puts a
floor under the trail. With the default separator, budget about 55px a level at
the large size and 45px at the small one: six large levels need 300px. A trail
that needs more than its container has runs past it rather than wrap, so pass
fewer levels where space is tight.

## Routing

Pass \`href\` so the crumb is a real link, and add \`onClick\` to hand the
navigation to your router. With \`onClick\` alone the crumb is still exposed as a
link and activates on Enter, but it cannot be opened in a new tab.

## Localisation

The component holds no copy of its own. Crumb text is children, and
\`aria-label\` names the landmark: it defaults to "Breadcrumb", so pass a
translated label in a localised product.
`;

/**
 * A 320 CSS px column, the width WCAG 1.4.10 (Reflow) is tested at. It gives
 * way to a narrower canvas, so the 320px Chromatic viewport shows the whole
 * trail. A story fixture only: it never ships.
 */
const NARROW_COLUMN = { inlineSize: '320px', maxInlineSize: '100%' } as const;

const onCrumbClick = fn();

/** Stands in for a router: takes over the navigation and records the call. */
const navigate: MouseEventHandler<HTMLAnchorElement> = (event) => {
	event.preventDefault();
	onCrumbClick(event);
};

const trail = (
	<>
		<BreadcrumbItem href="#home">Home</BreadcrumbItem>
		<BreadcrumbItem href="#fleet">Fleet</BreadcrumbItem>
		<BreadcrumbItem href="#vehicles">Vehicles</BreadcrumbItem>
		<BreadcrumbItem current>ABC-123</BreadcrumbItem>
	</>
);

const longTrail = (
	<>
		<BreadcrumbItem href="#home">Home</BreadcrumbItem>
		<BreadcrumbItem href="#fleet">Fleet management</BreadcrumbItem>
		<BreadcrumbItem href="#history">
			Service and repair history
		</BreadcrumbItem>
		<BreadcrumbItem current>ABC-123</BreadcrumbItem>
	</>
);

const meta = {
	title: 'Components/Breadcrumbs',
	component: Breadcrumbs,
	subcomponents: { BreadcrumbItem },
	tags: ['new'],
	parameters: {
		// Fail the story tests on any axe violation, not just report it.
		a11y: { test: 'error' },
		docs: {
			description: { component: GUIDE },
		},
	},
	args: {
		'aria-label': 'Breadcrumb',
		children: trail,
		size: 'large',
	},
	argTypes: {
		children: { control: false },
		separator: { control: false },
		size: { control: 'inline-radio', options: ['large', 'small'] },
		className: { table: { disable: true } },
		testId: { table: { disable: true } },
	},
} satisfies Meta<typeof Breadcrumbs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Standard: Story = {};

/** The smaller size, for dense screens. Both sizes reserve the same height. */
export const Small: Story = {
	args: { size: 'small' },
};

/**
 * The three things a crumb can be: a link to an ancestor, plain text for a
 * level with no page of its own, and the current page.
 */
export const CrumbKinds: Story = {
	args: {
		children: (
			<>
				<BreadcrumbItem href="#home">Home</BreadcrumbItem>
				<BreadcrumbItem>Reports</BreadcrumbItem>
				<BreadcrumbItem current>Fuel spend</BreadcrumbItem>
			</>
		),
	},
};

/** Any node can stand in for the slash. It stays hidden from screen readers. */
export const CustomSeparator: Story = {
	args: {
		separator: <Icon icon={CaretRightIcon} size="small" />,
	},
};

/**
 * Router integration. The first crumb keeps its `href` and lets `onClick` take
 * over plain clicks, leaving modified ones to the browser; the second has
 * `onClick` alone, so it is given the link role and a tab stop.
 */
export const WithRouterOnClick: Story = {
	args: {
		children: (
			<>
				<BreadcrumbItem
					href="#home"
					onClick={(event) => {
						// Leave modified clicks to the browser, so the crumb
						// still opens in a new tab or window.
						if (
							event.metaKey ||
							event.ctrlKey ||
							event.shiftKey ||
							event.altKey
						) {
							return;
						}

						event.preventDefault();
						onCrumbClick(event);
					}}
				>
					Home
				</BreadcrumbItem>
				<BreadcrumbItem onClick={onCrumbClick}>Vehicles</BreadcrumbItem>
				<BreadcrumbItem current>ABC-123</BreadcrumbItem>
			</>
		),
	},
};

/**
 * A trail too long for a 320px column. The middle crumbs truncate; the first
 * and the current crumb keep their text. Hover or tab to a truncated crumb to
 * read it.
 */
export const LongTrail: Story = {
	args: { children: longTrail },
	render: (args) => (
		<div style={NARROW_COLUMN}>
			<Breadcrumbs {...args} />
		</div>
	),
};

/**
 * German compounds in the same 320px column. The current page is the long one
 * here, so it truncates too: after the middle crumbs, and together with the
 * first.
 */
export const LongCopyGerman: Story = {
	...LongTrail,
	args: {
		'aria-label': 'Brotkrumennavigation',
		children: (
			<>
				<BreadcrumbItem href="#start">Startseite</BreadcrumbItem>
				<BreadcrumbItem href="#verwaltung">
					Fahrzeugverwaltung
				</BreadcrumbItem>
				<BreadcrumbItem href="#historie">
					Wartungs- und Reparaturhistorie
				</BreadcrumbItem>
				<BreadcrumbItem current>
					Kraftfahrzeughaftpflichtversicherung
				</BreadcrumbItem>
			</>
		),
	},
};

/**
 * Japanese has no spaces to break on. The small size, in the same 320px
 * column, still holds one line.
 */
export const LongCopyJapanese: Story = {
	...LongTrail,
	args: {
		'aria-label': 'パンくずリスト',
		children: (
			<>
				<BreadcrumbItem href="#home">ホーム</BreadcrumbItem>
				<BreadcrumbItem href="#vehicles">
					車両管理とメンテナンス
				</BreadcrumbItem>
				<BreadcrumbItem href="#history">
					整備・修理履歴の一覧
				</BreadcrumbItem>
				<BreadcrumbItem current>
					請求書の詳細情報を表示しています
				</BreadcrumbItem>
			</>
		),
		size: 'small',
	},
};

export const InteractionTest: Story = {
	args: {
		children: (
			<>
				<BreadcrumbItem href="#home" onClick={navigate}>
					Home
				</BreadcrumbItem>
				<BreadcrumbItem onClick={onCrumbClick}>Vehicles</BreadcrumbItem>
				{/* `current` wins over a link target left on the crumb. */}
				<BreadcrumbItem current href="#abc-123" onClick={navigate}>
					ABC-123
				</BreadcrumbItem>
			</>
		),
	},
	// Counts every crumb in the canvas, so it opts out of the Chromatic
	// decorator that renders a story once per theme. Storybook reads tags
	// from the source, so they stay literal.
	// eslint-disable-next-line sonarjs/no-duplicate-string
	tags: ['skip-themes'],
	play: async ({ canvas, step }) => {
		onCrumbClick.mockClear();

		const nav = canvas.getAllByRole('navigation', {
			name: 'Breadcrumb',
		})[0];
		const items = canvas.getAllByRole('listitem');

		await step(
			'exposes a labelled landmark and an ordered list',
			async () => {
				await expect(nav).toBeVisible();
				await expect(canvas.getAllByRole('list')[0].tagName).toBe('OL');
				await expect(items).toHaveLength(3);
			},
		);

		await step('renders the current page as text, not a link', async () => {
			const current = canvas.getAllByText('ABC-123')[0];

			await expect(current).toHaveAttribute('aria-current', 'page');
			await expect(current.closest('a')).toBeNull();
			await expect(canvas.getAllByRole('link')).toHaveLength(2);

			await userEvent.click(current);
			await expect(onCrumbClick).not.toHaveBeenCalled();
		});

		await step(
			'hides every separator from assistive technology',
			async () => {
				for (const item of items) {
					await expect(item.firstElementChild).toHaveAttribute(
						'aria-hidden',
						'true',
					);
				}
				// The first separator is not drawn at all.
				await expect(items[0].firstElementChild).not.toBeVisible();
				await expect(items[1].firstElementChild).toBeVisible();
			},
		);

		await step('calls onClick when a crumb is clicked', async () => {
			await userEvent.click(
				canvas.getAllByRole('link', { name: 'Home' })[0],
			);

			await expect(onCrumbClick).toHaveBeenCalledTimes(1);
		});

		await step('reaches an onClick-only crumb by keyboard', async () => {
			const home = canvas.getAllByRole('link', { name: 'Home' })[0];
			const vehicles = canvas.getAllByRole('link', {
				name: 'Vehicles',
			})[0];

			home.focus();
			await userEvent.tab();
			await expect(vehicles).toHaveFocus();

			await userEvent.keyboard('{Enter}');
			await expect(onCrumbClick).toHaveBeenCalledTimes(2);
		});
	},
};

const isTruncated = (element: Element) =>
	element.scrollWidth > element.clientWidth;

/**
 * A plain-text crumb that is truncated takes keyboard focus and widens, so it
 * can be read; one that fits stays out of the tab order.
 */
export const TruncatedPlainCrumb: Story = {
	...LongTrail,
	args: {
		children: (
			<>
				<BreadcrumbItem href="#home">Home</BreadcrumbItem>
				<BreadcrumbItem>
					Reports and analytics for the whole fleet
				</BreadcrumbItem>
				<BreadcrumbItem current>Fuel spend</BreadcrumbItem>
			</>
		),
	},
	// Measures crumbs in the canvas, so it opts out of the Chromatic
	// decorator that renders a story once per theme.
	tags: ['skip-themes'],
	play: async ({ canvas, canvasElement, step }) => {
		// Widths are compared across the play, so the web font has to be in.
		await canvasElement.ownerDocument.fonts.ready;

		const home = canvas.getAllByRole('link', { name: 'Home' })[0];
		const reports = canvas.getAllByText(
			'Reports and analytics for the whole fleet',
		)[0];
		const current = canvas.getAllByText('Fuel spend')[0];

		await step('makes a truncated plain crumb a tab stop', async () => {
			await expect(isTruncated(reports)).toBe(true);
			await waitFor(() =>
				expect(reports).toHaveAttribute('tabindex', '0'),
			);
		});

		// Checked at rest: widening another crumb can squeeze this one until
		// it truncates, and then it rightly becomes a tab stop.
		await step(
			'keeps an untruncated crumb out of the tab order',
			async () => {
				await expect(isTruncated(current)).toBe(false);
				await expect(current).not.toHaveAttribute('tabindex');
				await expect(current.tabIndex).toBe(-1);
				await expect(current).toHaveAttribute('aria-current', 'page');
			},
		);

		await step('widens the plain crumb when it takes focus', async () => {
			const widthAtRest = reports.clientWidth;

			home.focus();
			await userEvent.tab();

			await expect(reports).toHaveFocus();
			await expect(reports.matches(':focus-visible')).toBe(true);
			await expect(getComputedStyle(reports).outlineStyle).toBe('solid');
			await expect(reports.clientWidth).toBeGreaterThan(widthAtRest);
			// Still a tab stop while widened, though it no longer truncates.
			await expect(reports).toHaveAttribute('tabindex', '0');
		});

		await step('returns to rest when focus leaves', async () => {
			reports.blur();

			await expect(reports).not.toHaveFocus();
			await waitFor(() => expect(isTruncated(reports)).toBe(true));
			await expect(reports).toHaveAttribute('tabindex', '0');
			await waitFor(() =>
				expect(current).not.toHaveAttribute('tabindex'),
			);
			await expect(isTruncated(current)).toBe(false);
		});
	},
};

/** WCAG 2.2 minimum target size (2.5.8), in CSS pixels. */
const MINIMUM_TARGET_SIZE = 24;

const SHORT_LABEL = 'A';
const LONG_LABEL = 'Reports and analytics';

/** A trail whose middle crumb is squeezed to its minimum, with a button that lengthens its label. */
const LabelChangeHarness = () => {
	const [label, setLabel] = useState(SHORT_LABEL);

	return (
		<>
			<button type="button" onClick={() => setLabel(LONG_LABEL)}>
				Lengthen the middle crumb
			</button>
			<div style={NARROW_COLUMN}>
				<Breadcrumbs>
					<BreadcrumbItem href="#fleet">
						Fleet management and servicing for every vehicle
					</BreadcrumbItem>
					<BreadcrumbItem>{label}</BreadcrumbItem>
					<BreadcrumbItem current>
						Service and repair history for ABC-123 and its trailer
					</BreadcrumbItem>
				</Breadcrumbs>
			</div>
		</>
	);
};

/**
 * A plain crumb held at its 24px minimum keeps its box when its label grows,
 * so nothing resizes. It still becomes a tab stop once the new label
 * truncates.
 */
export const LabelChangeAtMinimum: Story = {
	...LongTrail,
	// Measures crumbs in the canvas, so it opts out of the Chromatic
	// decorator that renders a story once per theme.
	tags: ['skip-themes'],
	render: () => <LabelChangeHarness />,
	play: async ({ canvas, canvasElement, step }) => {
		await canvasElement.ownerDocument.fonts.ready;

		const middle = canvas.getAllByText(SHORT_LABEL)[0];

		// A ResizeObserver delivers its first measurement at the next frame:
		// wait for it, so the tab-stop check reads the hook's decision and not
		// its initial state.
		await new Promise((resolve) => requestAnimationFrame(resolve));
		await new Promise((resolve) => requestAnimationFrame(resolve));

		await step(
			'starts at its minimum, fitting, with no tab stop',
			async () => {
				await expect(middle.getBoundingClientRect().width).toBe(
					MINIMUM_TARGET_SIZE,
				);
				await expect(isTruncated(middle)).toBe(false);
				await expect(middle).not.toHaveAttribute('tabindex');
			},
		);

		await step(
			'becomes a tab stop when a longer label truncates',
			async () => {
				await userEvent.click(
					canvas.getAllByRole('button', {
						name: 'Lengthen the middle crumb',
					})[0],
				);

				await expect(middle).toHaveTextContent(LONG_LABEL);
				await expect(middle.getBoundingClientRect().width).toBe(
					MINIMUM_TARGET_SIZE,
				);
				await expect(isTruncated(middle)).toBe(true);
				await waitFor(() =>
					expect(middle).toHaveAttribute('tabindex', '0'),
				);
			},
		);
	},
};

type PlayContext = Parameters<NonNullable<Story['play']>>[0];

/**
 * Moves focus along the trail and checks that it holds one box throughout:
 * the focused crumb widens, no other crumb grows, and none drops below the
 * minimum target size.
 */
const expectTrailHoldsItsBox = async (
	{ canvas, canvasElement, step }: PlayContext,
	{ endsFitAtRest }: { endsFitAtRest: boolean },
) => {
	// Widths are compared across the play, so the web font has to be in.
	await canvasElement.ownerDocument.fonts.ready;

	const nav = canvas.getAllByRole('navigation')[0];
	const items = canvas.getAllByRole('listitem');
	const links = canvas.getAllByRole('link');
	const current = canvas.getAllByRole('listitem').at(-1)
		?.lastElementChild as HTMLElement;
	const crumbs = [...links, current];
	const box = () => {
		const { height, left, top, width } = nav.getBoundingClientRect();
		return { height, left, top, width };
	};
	const atRest = box();
	const widthsAtRest = crumbs.map((crumb) => crumb.clientWidth);

	await step('keeps the whole trail on one line', async () => {
		const tops = items.map((item) => item.getBoundingClientRect().top);

		await expect(new Set(tops).size).toBe(1);
		await expect(nav.scrollWidth).toBeLessThanOrEqual(nav.clientWidth);
	});

	await step('truncates the middle with an ellipsis', async () => {
		await expect(links).toHaveLength(3);
		await expect(isTruncated(links[0])).toBe(!endsFitAtRest);
		await expect(isTruncated(current)).toBe(!endsFitAtRest);

		for (const link of links.slice(1)) {
			await expect(isTruncated(link)).toBe(true);
			await expect(getComputedStyle(link).textOverflow).toBe('ellipsis');
		}
	});

	await step('widens a focused crumb inside the same box', async () => {
		for (const [index, link] of links.entries()) {
			const wasTruncated = isTruncated(link);

			link.focus();
			await expect(link).toHaveFocus();
			await expect(link.matches(':focus-visible')).toBe(true);

			if (wasTruncated) {
				await expect(link.clientWidth).toBeGreaterThan(
					widthsAtRest[index],
				);
			}

			await expect(box()).toEqual(atRest);
			await expect(nav.scrollWidth).toBeLessThanOrEqual(nav.clientWidth);

			for (const [other, crumb] of crumbs.entries()) {
				const { height, width } = crumb.getBoundingClientRect();

				// No other crumb grows, so the widened one cannot slide
				// out from under a pointer.
				if (crumb !== link) {
					await expect(crumb.clientWidth).toBeLessThanOrEqual(
						widthsAtRest[other],
					);
				}
				// Whatever gave up the room is still a full-size target.
				await expect(width).toBeGreaterThanOrEqual(MINIMUM_TARGET_SIZE);
				await expect(height).toBeGreaterThanOrEqual(
					MINIMUM_TARGET_SIZE,
				);
			}

			link.blur();
		}
	});

	await step('returns to rest when focus leaves', async () => {
		await expect(box()).toEqual(atRest);
		await expect(crumbs.map((crumb) => crumb.clientWidth)).toEqual(
			widthsAtRest,
		);
	});
};

/**
 * The trail holds one box. Focusing a truncated crumb gives it room taken
 * from its neighbours, never by growing or wrapping the trail.
 */
export const ZeroLayoutShift: Story = {
	...LongTrail,
	// Measures every crumb in the canvas, so it opts out of the Chromatic
	// decorator that renders a story once per theme.
	tags: ['skip-themes'],
	play: (context) => expectTrailHoldsItsBox(context, { endsFitAtRest: true }),
};

/**
 * The same checks on a trail whose first and current crumbs are long and its
 * middle ones short. Widening a short crumb leaves room over, and this is
 * where another crumb would grow if it were handed that room.
 */
export const ZeroLayoutShiftTruncatedEnds: Story = {
	...LongTrail,
	args: {
		children: (
			<>
				<BreadcrumbItem href="#fleet">
					Fleet management and servicing
				</BreadcrumbItem>
				<BreadcrumbItem href="#vehicles">Vehicles</BreadcrumbItem>
				<BreadcrumbItem href="#history">History</BreadcrumbItem>
				<BreadcrumbItem current>
					Service and repair history for ABC-123
				</BreadcrumbItem>
			</>
		),
	},
	tags: ['skip-themes'],
	play: (context) =>
		expectTrailHoldsItsBox(context, { endsFitAtRest: false }),
};
