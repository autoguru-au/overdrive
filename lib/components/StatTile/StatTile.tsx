import { ArrowDownIcon, ArrowRightIcon, ArrowUpIcon } from '@autoguru/icons';
import clsx, { type ClassValue } from 'clsx';
import React, { type FunctionComponent, type ReactNode, useId } from 'react';

import type { TestIdProp } from '../../types';
import { useBox } from '../Box/useBox/useBox';
import { Icon } from '../Icon/Icon';
import { Text, type TextProps } from '../Text/Text';

import * as styles from './StatTile.css';

/** The direction the figure moved in: the way the arrow points. */
export type StatTileTrend = 'up' | 'down' | 'flat';

/** Whether the movement is good news, bad news or neither: the colour. */
export type StatTileTone = 'positive' | 'negative' | 'neutral';

/** How the figure changed against an earlier one. */
export interface StatTileDelta {
	/**
	 * The change in words and figures, formatted and translated by the
	 * consumer, for example with `Intl.NumberFormat`. It carries the whole
	 * meaning: the arrow beside it is decorative and hidden from assistive
	 * technology, so say which way the figure moved here.
	 */
	text: ReactNode;
	/**
	 * The way the arrow points: `up`, `down`, or level for `flat`.
	 * Leave it out and no arrow is drawn, for a delta that has no direction
	 * or is still loading.
	 */
	trend?: StatTileTrend;
	/**
	 * The colour of the delta line. It is separate from `trend` because the
	 * direction does not say whether a change is welcome: a falling cost is
	 * `down` and `positive`. Colour does not reach every reader, so where the
	 * judgement matters, say it in `text` as well.
	 * @default 'neutral'
	 */
	tone?: StatTileTone;
}

export interface StatTileProps extends TestIdProp {
	/**
	 * Names the figure, in the consumer's own translated copy. It is the
	 * accessible name of the tile.
	 */
	label: ReactNode;
	/**
	 * The figure, already formatted for the user's locale, for example with
	 * `Intl.NumberFormat`. It asks the font for tabular figures, so digits
	 * share one width wherever the font has them. The default theme's font,
	 * Averta, has none, so for now its digits stay proportional and a figure
	 * that changes in place can change width.
	 *
	 * While the figure loads, pass a placeholder here, such as a `LoadingBox`
	 * in an inline-block wrapper, with a text alternative of its own: the tile
	 * has no other way to say that a figure is on its way. The line keeps its
	 * height, so the tile stays where it is when the figure arrives, as long as
	 * the placeholder does not make the line taller. A block placeholder may be
	 * as tall as one line of the value. An inline one sits on the text
	 * baseline, so keep it no taller than the digits, or align it to the top of
	 * the line. Beside a `unit`, make the placeholder inline: a block pushes
	 * the unit onto a line of its own.
	 *
	 * Give the tile room for the longest figure it will show. A figure wider
	 * than the tile breaks onto a second line rather than spill out of it.
	 */
	value: ReactNode;
	/**
	 * A unit set after the value, a space apart, in smaller, quieter type.
	 * Where the locale
	 * places the unit before the figure, or joins the two differently, format
	 * both into `value` with `Intl.NumberFormat` and leave this out.
	 */
	unit?: ReactNode;
	/**
	 * How the figure changed: a trend arrow and a line of text. Nothing is
	 * drawn, arrow included, while `text` is `null`, `undefined`, a boolean
	 * or `''`. While the change loads, pass a placeholder as `text` and leave
	 * `trend` out: the line keeps its place with no arrow to mislead.
	 */
	delta?: StatTileDelta;
	/**
	 * A line of supporting copy under the figure, such as the period it
	 * covers. It is the quietest line of the tile.
	 */
	caption?: ReactNode;
	/**
	 * The element rendered. A `div` is a labelled group. Use `li` for a tile
	 * that is one of a list of figures, inside a `ul` or an `ol`: it stays a
	 * plain list item, so the list keeps its semantics and its item count.
	 * Give that list `role="list"`: Safari stops announcing a list that has
	 * no markers, which Overdrive's reset removes, unless it has the role.
	 * @default 'div'
	 */
	as?: 'div' | 'li';
	/**
	 * Additional class names for the root. Sprinkles classes sit in a lower
	 * cascade layer, so they cannot override what the component sets.
	 */
	className?: ClassValue;
}

const TREND_ICON = {
	up: ArrowUpIcon,
	down: ArrowDownIcon,
	flat: ArrowRightIcon,
} as const satisfies Record<StatTileTrend, unknown>;

const TONE_COLOR = {
	positive: 'successText',
	negative: 'alertText',
	neutral: 'secondary',
} as const satisfies Record<StatTileTone, TextProps['color']>;

/**
 * Whether a slot holds something React will draw. A plain truthiness test
 * would drop the number `0`, which React does draw.
 */
const hasContent = (node: ReactNode) =>
	node !== null &&
	node !== undefined &&
	typeof node !== 'boolean' &&
	node !== '';

/**
 * One figure with its name: a count, a total, an average. An optional unit,
 * a delta against an earlier figure and a caption sit around it.
 *
 * Every word and every figure arrives through props, so the consumer formats
 * and translates them. The component holds no state and renders the same
 * markup on the server and the client.
 *
 * The figure is the loudest thing in the tile, its name sits quietly above
 * it, and the delta and caption follow in smaller type. Only the lines that
 * are passed take up room. In a grid that holds only tiles, the lines of a
 * row of tiles share one set of rows, so the figures line up across the row
 * even when a label wraps, and so do the lines under them. Copy that wraps makes the tile
 * taller rather than be cut off. There is no loading prop: pass a placeholder
 * as `value` and the tile stays still when the figure arrives.
 *
 * Each slot is rendered in a `span`, so pass text and inline content. Marked-up
 * text, such as a figure with its cents set smaller, stays one run of text.
 */
export const StatTile: FunctionComponent<StatTileProps> = ({
	label,
	value,
	unit,
	delta,
	caption,
	as = 'div',
	className,
	testId,
}) => {
	const labelId = useId();
	const hasDelta = delta !== undefined && hasContent(delta.text);
	const hasCaption = hasContent(caption);

	const { Component: Root, componentProps: rootProps } = useBox({
		as,
		// Set through the style prop, not in the component's own styles: a
		// painted surface also points the link colours at the pair that
		// suits it, so a link in a tile on a dark page stays readable.
		backgroundColor: 'default',
		className: [styles.root, className],
		odComponent: 'stat-tile',
		testId,
		// A list item is already a group of its own content, and a role on
		// it would take it out of its list.
		...(as === 'div' ? { role: 'group', 'aria-labelledby': labelId } : {}),
	});

	return (
		<Root {...rootProps}>
			<Text
				className={styles.label}
				color="secondary"
				id={labelId}
				size="3"
			>
				{label}
			</Text>
			<Text
				className={[
					styles.value,
					!hasDelta && !hasCaption && styles.valueIsLastLine,
				]}
				color="primary"
				size="7"
				weight="bold"
			>
				{value}
				{hasContent(unit) ? (
					<>
						{' '}
						<Text
							className={styles.unit}
							color="secondary"
							size="3"
							weight="normal"
						>
							{unit}
						</Text>
					</>
				) : null}
			</Text>
			{hasDelta ? (
				<Text
					className={[
						styles.delta,
						!hasCaption && styles.deltaIsLastLine,
					]}
					color={TONE_COLOR[delta.tone ?? 'neutral']}
					size="3"
					weight="medium"
				>
					{delta.trend ? (
						<span
							className={clsx(
								styles.trendIconSlot,
								delta.trend === 'flat' && styles.levelTrend,
							)}
						>
							<Icon icon={TREND_ICON[delta.trend]} size="small" />
						</span>
					) : null}
					<span className={styles.deltaText}>{delta.text}</span>
				</Text>
			) : null}
			{hasCaption ? (
				<Text
					className={[
						styles.caption,
						!hasDelta && styles.captionFollowsValue,
					]}
					color="secondary"
					size="2"
				>
					{caption}
				</Text>
			) : null}
		</Root>
	);
};

StatTile.displayName = 'StatTile';
