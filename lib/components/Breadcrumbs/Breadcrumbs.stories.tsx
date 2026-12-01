import { CaretRightIcon } from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { type MouseEventHandler, useState } from 'react';
import { expect, fn, userEvent, waitFor } from 'storybook/test';

import { Button } from '../Button/Button';
import { Heading } from '../Heading/Heading';
import { Icon } from '../Icon/Icon';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

import { BreadcrumbItem, Breadcrumbs } from './Breadcrumbs';

const GUIDE = `
Breadcrumbs show where a page sits in a hierarchy and link back to each of its
ancestors. Put the trail above the page heading.

## Anatomy

A \`nav\` landmark holding an ordered list. Each \`BreadcrumbItem\` is a link to an
ancestor, except the one marked \`current\`: that is plain text carrying
\`aria-current="page"\`. A crumb with neither \`href\` nor \`onClick\` is plain text
too, for a level that has no page of its own.

Separators are decorative and hidden from assistive technology. The default is
a slash; pass \`separator\` for anything else.

## Hierarchy

The current page is where the eye lands: body ink and a heavier weight. Links
take TextLink's quieter linked-text appearance (\`variant="secondary"\`): body
ink at regular weight, underlined in every state, so they do not rely on
colour to stand apart from plain text, and the underline takes the link
colour on hover. A level with no page of its own is plain and quieter still.
Separators are the quietest of all.

Above a page heading, use the small size and let the heading name the page in
its own words, so the heading and the current crumb do not say the same thing
twice.

## Every label in full

A trail that does not fit wraps onto another row. It never squeezes its
crumbs, so no label is cut down to a letter or two. A row that wraps starts
on a label, and its separator stays at the end of the row above.

Only a crumb longer than a whole row truncates, with an ellipsis at the end
of that row. A tooltip then gives the full label on hover, on keyboard focus
and on tap. A crumb that is plain text, the current page included, takes
focus only while it is truncated: it is a tab stop when there is more to read
and none when it fits.

Every crumb reserves 24px of height, so a link stays a usable target and
wrapped rows keep an even rhythm. A deep trail takes several rows on a narrow
screen: pass the levels that help the reader, not every level there is.

A label that truncates keeps a whole row, so lead it with the words that tell
it apart.

In a right-to-left trail an icon separator is mirrored, so a chevron points
the way the trail reads.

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
		<BreadcrumbItem href="#vehicles">Vehicles</BreadcrumbItem>
		<BreadcrumbItem href="#abc-123">ABC-123</BreadcrumbItem>
		<BreadcrumbItem href="#history">
			Service and repair history
		</BreadcrumbItem>
		<BreadcrumbItem current>Invoice 522698</BreadcrumbItem>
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

const isTruncated = (element: Element) =>
	element.scrollWidth > element.clientWidth;

/**
 * A crumb measures itself after it is laid out, a frame after it renders.
 * Two frames on, every crumb in the canvas has been measured.
 */
const crumbsMeasured = () =>
	new Promise<void>((resolve) => {
		requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
	});

const renderInNarrowColumn: Story['render'] = (args) => (
	<div style={NARROW_COLUMN}>
		<Breadcrumbs {...args} />
	</div>
);

export const Standard: Story = {};

/** The smaller size, for dense screens. Both sizes reserve the same height. */
export const SmallSize: Story = {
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

/** The least a trail holds: one ancestor and the current page. */
export const TwoLevels: Story = {
	args: {
		children: (
			<>
				<BreadcrumbItem href="#vehicles">Vehicles</BreadcrumbItem>
				<BreadcrumbItem current>ABC-123</BreadcrumbItem>
			</>
		),
	},
};

/**
 * Any node can stand in for the slash, here an icon at both sizes. It stays
 * hidden from screen readers, and the trail keeps the same rhythm.
 */
export const CustomSeparator: Story = {
	args: {
		separator: <Icon icon={CaretRightIcon} size="small" />,
	},
	render: (args) => (
		<Stack space="3">
			<Breadcrumbs {...args} />
			{/* Two landmarks on one page need a name each. */}
			<Breadcrumbs
				{...args}
				aria-label="Breadcrumb, small"
				size="small"
			/>
		</Stack>
	),
};

/**
 * A link under the pointer: its underline takes the link colour. `:hover`
 * cannot be set from an arg, so the story sets `data-hover`, the attribute
 * Overdrive's shared hover selector already matches.
 */
export const Hover: Story = {
	play: async ({ canvas }) => {
		for (const link of canvas.getAllByRole('link', { name: 'Fleet' })) {
			link.firstElementChild?.setAttribute('data-hover', '');
		}
	},
};

const playKeyboardFocus: Story['play'] = async ({ canvas, step }) => {
	const vehicles = canvas.getAllByRole('link', { name: 'Vehicles' })[0];
	const registration = canvas.getAllByRole('link', { name: 'ABC-123' })[0];

	await step('moves focus along the trail with Tab', async () => {
		vehicles.focus();
		await userEvent.tab();

		await expect(registration).toHaveFocus();
		await expect(getComputedStyle(registration).outlineStyle).toBe('solid');
	});
};

/**
 * Keyboard focus in a trail that wraps, here in a 320px column. The ring
 * belongs to one crumb: it stays clear of the separators beside it and of the
 * rows above and below. The story ends with a link focused.
 */
export const KeyboardFocus: Story = {
	args: { children: longTrail },
	render: renderInNarrowColumn,
	// Drives focus in the canvas, so it opts out of the Chromatic decorator
	// that renders a story once per theme.
	tags: ['skip-themes'],
	play: playKeyboardFocus,
};

/** The same at the small size, where the rows sit closer. */
export const KeyboardFocusSmallSize: Story = {
	...KeyboardFocus,
	args: { children: longTrail, size: 'small' },
};

/**
 * Six levels: the densest a trail gets. Where it fits it is one row. On a
 * narrow screen it wraps onto more rows and every label shows in full. A row
 * starts on a label; its separator stays at the end of the row above.
 */
export const LongTrail: Story = {
	args: { children: longTrail },
};

/** German compounds: on a narrow screen they wrap as whole labels. */
export const LongLabelsInGerman: Story = {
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
 * Japanese has no spaces to break on. The small size wraps between crumbs
 * and keeps every label whole.
 */
export const LongLabelsInJapanese: Story = {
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

const VERY_LONG_LABEL =
	'ABC-123 service and repair history, with the trailer it tows';

const TOOLTIP = '[role="tooltip"]';

/**
 * The one case that truncates: a label longer than a whole row, here in a
 * 320px column. It keeps the full row, ends in an ellipsis, and gives its
 * full label in a tooltip on hover, on keyboard focus and on tap. A
 * plain-text crumb becomes a tab stop while it is truncated, so the keyboard
 * can reach that tooltip. The story ends with the crumb focused and the
 * tooltip open.
 */
export const TruncatedLabel: Story = {
	args: {
		children: (
			<>
				<BreadcrumbItem href="#home">Home</BreadcrumbItem>
				<BreadcrumbItem href="#vehicles">Vehicles</BreadcrumbItem>
				<BreadcrumbItem current>{VERY_LONG_LABEL}</BreadcrumbItem>
			</>
		),
	},
	render: renderInNarrowColumn,
	// Measures crumbs in the canvas, so it opts out of the Chromatic
	// decorator that renders a story once per theme. Storybook reads tags
	// from the source, so they stay literal.
	// eslint-disable-next-line sonarjs/no-duplicate-string
	tags: ['skip-themes'],
	play: async ({ canvas, canvasElement, step }) => {
		// Widths are measured, so the web font has to be in.
		await canvasElement.ownerDocument.fonts.ready;
		// And every crumb has been measured before its flag is read.
		await crumbsMeasured();

		const home = canvas.getAllByRole('link', { name: 'Home' })[0];
		const vehicles = canvas.getAllByRole('link', { name: 'Vehicles' })[0];
		const current = canvas.getAllByText(VERY_LONG_LABEL)[0];
		const tooltipIn = () =>
			canvasElement.ownerDocument.querySelector(TOOLTIP);

		const focusTheTruncatedCrumb = async () => {
			vehicles.focus();
			await userEvent.tab();
			await expect(current).toHaveFocus();
		};

		await step('truncates only the crumb longer than a row', async () => {
			await expect(isTruncated(current)).toBe(true);
			await expect(getComputedStyle(current).textOverflow).toBe(
				'ellipsis',
			);
			await expect(isTruncated(home)).toBe(false);
			await expect(isTruncated(vehicles)).toBe(false);
			await expect(home).not.toHaveAttribute('data-truncated');
		});

		await step('gives the truncated crumb the whole row', async () => {
			const list = canvas.getAllByRole('list')[0];

			await expect(current.getBoundingClientRect().width).toBeCloseTo(
				list.getBoundingClientRect().width,
				0,
			);
		});

		await step('makes the truncated plain crumb a tab stop', async () => {
			await waitFor(() =>
				expect(current).toHaveAttribute('tabindex', '0'),
			);
			await expect(current).toHaveAttribute('data-truncated');
			await expect(current).toHaveAttribute('aria-current', 'page');
		});

		await step('gives the full label in a tooltip on focus', async () => {
			await focusTheTruncatedCrumb();
			await expect(getComputedStyle(current).outlineStyle).toBe('solid');

			const tooltip = await waitFor(() => {
				const found = tooltipIn();
				if (!found) throw new Error('no tooltip yet');
				return found;
			});

			await expect(tooltip).toHaveTextContent(VERY_LONG_LABEL);
			await waitFor(() =>
				expect(current).toHaveAttribute('aria-describedby', tooltip.id),
			);
		});

		await step('closes the tooltip when focus leaves', async () => {
			current.blur();

			await waitFor(() =>
				expect(current).not.toHaveAttribute('aria-describedby'),
			);
			// Still truncated, so still a tab stop.
			await expect(current).toHaveAttribute('tabindex', '0');
		});

		await step('ends focused, with the tooltip open', async () => {
			await focusTheTruncatedCrumb();
			await waitFor(() =>
				expect(current).toHaveAttribute('aria-describedby'),
			);
		});
	},
};

const ARABIC_TRAIL = (
	<>
		<BreadcrumbItem href="#home">الرئيسية</BreadcrumbItem>
		<BreadcrumbItem href="#fleet">الأسطول</BreadcrumbItem>
		<BreadcrumbItem href="#vehicles">المركبات</BreadcrumbItem>
		<BreadcrumbItem current>ABC-123</BreadcrumbItem>
	</>
);

/**
 * Right to left. The trail is laid out with logical properties only, so it
 * starts on the right and each separator still trails its crumb. An icon
 * separator is mirrored, so a chevron points the way the trail reads. A slash
 * is left as the font draws it.
 */
export const RightToLeft: Story = {
	args: {
		'aria-label': 'مسار التنقل',
		children: ARABIC_TRAIL,
	},
	render: (args) => (
		<div dir="rtl" lang="ar">
			<Stack space="6">
				<Breadcrumbs {...args} />
				{/* Two landmarks on one page need a name each. */}
				<Breadcrumbs
					{...args}
					aria-label="مسار التنقل بالأسهم"
					separator={<Icon icon={CaretRightIcon} size="small" />}
				/>
			</Stack>
		</div>
	),
};

/**
 * Where a trail lives, at its densest: six levels above a page heading, a
 * clear step away from it. The small size keeps the trail a navigation layer
 * and leaves the heading in charge. The heading names the page in its own
 * words, so it does not repeat the current crumb.
 */
export const InAPageHeader: Story = {
	args: { children: longTrail, size: 'small' },
	render: (args) => (
		<Stack space="3">
			<Breadcrumbs {...args} />
			<Stack space="1">
				<Heading as="h1" size="7">
					Brake service and front tyres
				</Heading>
				<Text as="p" color="secondary" size="3">
					Issued 14 March 2026 · Paid
				</Text>
			</Stack>
			<div>
				<Button size="small">Download invoice</Button>
			</div>
		</Stack>
	),
};

/**
 * Router integration. The first crumb keeps its `href` and lets `onClick` take
 * over plain clicks, leaving modified ones to the browser; the second has
 * `onClick` alone, so it is given the link role and a tab stop.
 */
export const RouterNavigation: Story = {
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
	// A fixture for the play function, not a usage example, so it stays out
	// of the docs. It counts every crumb in the canvas, so it also opts out
	// of the Chromatic decorator that renders a story once per theme.
	tags: ['test', '!autodocs', 'skip-themes'],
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
			// It fits, so once it has been measured it is still no tab stop.
			await crumbsMeasured();
			await expect(current).not.toHaveAttribute('tabindex');
			await expect(current).not.toHaveAttribute('data-truncated');

			await userEvent.click(current);
			await expect(onCrumbClick).not.toHaveBeenCalled();
		});

		await step(
			'hides every separator from assistive technology',
			async () => {
				for (const item of items) {
					await expect(item.lastElementChild).toHaveAttribute(
						'aria-hidden',
						'true',
					);
				}
				// A separator trails its crumb; the last is not drawn at all.
				await expect(items[0].lastElementChild).toBeVisible();
				await expect(items[2].lastElementChild).not.toBeVisible();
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

/** WCAG 2.2 minimum target size (2.5.8), in CSS pixels. */
const MINIMUM_TARGET_SIZE = 24;

/**
 * A regression guard, not a usage example. In a 320px column the long trail
 * wraps and no crumb truncates: every label shows in full, the trail stays
 * inside its column, a row never starts on a separator, and every link is
 * still a full-size target.
 */
export const WrapsWithoutTruncating: Story = {
	args: { children: longTrail },
	render: renderInNarrowColumn,
	// Measures every crumb in the canvas, so it opts out of the Chromatic
	// decorator that renders a story once per theme. Test-only: it shows
	// nothing the Long Trail story does not.
	tags: ['test', '!autodocs', 'skip-themes'],
	play: async ({ canvas, canvasElement, step }) => {
		// Widths are measured, so the web font has to be in.
		await canvasElement.ownerDocument.fonts.ready;
		// And every crumb has been measured before its flag is read.
		await crumbsMeasured();

		const nav = canvas.getAllByRole('navigation')[0];
		const items = canvas.getAllByRole('listitem');
		const crumbs = items.map((item) => item.firstElementChild as Element);

		await step('wraps onto more than one row', async () => {
			const tops = items.map((item) => item.getBoundingClientRect().top);

			await expect(new Set(tops).size).toBeGreaterThan(1);
		});

		await step('shows every label in full', async () => {
			for (const crumb of crumbs) {
				await expect(isTruncated(crumb)).toBe(false);
				await expect(crumb).not.toHaveAttribute('data-truncated');
			}
		});

		await step('stays inside its column', async () => {
			await expect(nav.scrollWidth).toBeLessThanOrEqual(nav.clientWidth);
		});

		await step('starts every row on a label', async () => {
			const { left } = nav.getBoundingClientRect();

			for (const [index, item] of items.entries()) {
				const startsRow =
					index === 0 ||
					item.getBoundingClientRect().top >
						items[index - 1].getBoundingClientRect().top;

				if (startsRow) {
					await expect(
						crumbs[index].getBoundingClientRect().left,
					).toBeCloseTo(left, 0);
				}
			}
		});

		await step('keeps every link a full-size target', async () => {
			for (const link of canvas.getAllByRole('link')) {
				await expect(
					link.getBoundingClientRect().height,
				).toBeGreaterThanOrEqual(MINIMUM_TARGET_SIZE);
			}
		});
	},
};

const OPEN_INVOICE = 'Open the invoice';

/**
 * A trail rendered from a route array keyed by position: going one level
 * deeper turns the second crumb from the current page into a link, with a
 * longer label.
 */
const DeepeningTrail = () => {
	const [isDeeper, setIsDeeper] = useState(false);

	return (
		<Stack space="4">
			<div style={NARROW_COLUMN}>
				<Breadcrumbs>
					<BreadcrumbItem href="#home">Home</BreadcrumbItem>
					{isDeeper ? (
						<BreadcrumbItem href="#history">
							{VERY_LONG_LABEL}
						</BreadcrumbItem>
					) : (
						<BreadcrumbItem current>Vehicles</BreadcrumbItem>
					)}
					{isDeeper ? (
						<BreadcrumbItem current>Invoice</BreadcrumbItem>
					) : null}
				</Breadcrumbs>
			</div>
			<div>
				<Button onClick={() => setIsDeeper(true)} size="small">
					{OPEN_INVOICE}
				</Button>
			</div>
		</Stack>
	);
};

/**
 * A regression guard, not a usage example. A crumb that changes in place from
 * plain text to a link is a new element, and it is measured like any other:
 * when its label is longer than a row it truncates and offers its tooltip.
 */
export const CrumbChangesKind: Story = {
	render: () => <DeepeningTrail />,
	// Test-only, and it measures the crumbs in the canvas, so it renders once
	// rather than once per theme.
	tags: ['test', '!autodocs', 'skip-themes'],
	play: async ({ canvas, canvasElement, step }) => {
		// Widths are measured, so the web font has to be in.
		await canvasElement.ownerDocument.fonts.ready;
		// And every crumb has been measured before its flag is read.
		await crumbsMeasured();

		await step('a crumb that fits is not marked truncated', async () => {
			await expect(
				canvas.getAllByText('Vehicles')[0],
			).not.toHaveAttribute('data-truncated');
		});

		await step(
			'the link that replaces it is measured and marked truncated',
			async () => {
				await userEvent.click(
					canvas.getAllByRole('button', { name: OPEN_INVOICE })[0],
				);

				const link = canvas.getAllByRole('link', {
					name: VERY_LONG_LABEL,
				})[0];

				await expect(isTruncated(link)).toBe(true);
				await waitFor(() =>
					expect(link).toHaveAttribute('data-truncated'),
				);
			},
		);
	},
};
