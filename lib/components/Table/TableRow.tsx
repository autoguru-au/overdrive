import { assignInlineVars } from '@vanilla-extract/dynamic';
import clsx from 'clsx';
import * as React from 'react';
import { forwardRef, MouseEventHandler, ReactNode } from 'react';

import type { TestIdProp } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { Box } from '../Box/Box';

import { rowEntering, staggerIndex as staggerIndexVar } from './TableRow.css';
import { type TableRowContext, TableRowContextProvider } from './context';

export interface TableRowProps extends TestIdProp {
	/** Click handler fired when any part of the row is clicked. */
	onClick?: MouseEventHandler<HTMLTableRowElement>;

	/**
	 * Controls whether hovering a cell in this row paints the hover background
	 * across the whole row. Defaults to `true`. Cells can override it with
	 * their own `hover` prop; a cell that opts back in inside a `hover={false}`
	 * row washes just that cell.
	 */
	hover?: boolean;

	/**
	 * Opt-in intent accent. Paints an `IntentStripe` of this intent along the
	 * inline-start edge of the row's first cell (the left edge in left-to-right
	 * text, the right edge in right-to-left), and mirrors the value to
	 * `data-intent` on the `<tr>` for styling. Omit it for a plain row.
	 *
	 * The first cell must be a `TableCell`: a row that starts with a
	 * `TableHeadCell` or any other element shows no stripe, though
	 * `data-intent` is still set.
	 *
	 * The stripe is decorative: it has no accessible name, and Windows forced
	 * colours mode does not paint it. Colour alone must not carry meaning, so
	 * put the status the intent stands for in one of the row's cells as text
	 * too. It is absolutely positioned, so it takes no space and moves nothing
	 * when the intent changes. It sits inside the first cell's padding, so with
	 * `padding="none"` it covers the start of that cell's content.
	 *
	 * @example
	 * <TableRow intent="danger">
	 *   <TableCell>DB40ZI</TableCell>
	 *   <TableCell>{t('status.overdue')}</TableCell>
	 * </TableRow>
	 */
	intent?: TableRowContext['intent'];

	/**
	 * Opt-in entrance animation. When set to a number, the row's cells
	 * animate in with a staggered slide-up-and-fade (translateY 12px → 0,
	 * opacity 0 → 1, 300 ms with the decelerate easing token).
	 *
	 * Pass the row's index within the list (0, 1, 2, …) so each row waits
	 * `staggerIndex * 50 ms` before animating — producing a cascade.
	 * Omit the prop to disable the animation entirely.
	 *
	 * @example
	 * {rows.map((row, i) => (
	 *   <TableRow key={row.id} staggerIndex={i}>…</TableRow>
	 * ))}
	 */
	staggerIndex?: number;

	/** Custom className applied to the underlying `<tr>` element. */
	className?: string;

	/** Inline style applied to the underlying `<tr>` element. */
	style?: React.CSSProperties;

	/** The cells of the row - `TableCell` or `TableHeadCell` elements. */
	children: ReactNode | ReactNode[];
}

export const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(
	(
		{
			children,
			onClick,
			className,
			style,
			staggerIndex,
			hover = true,
			intent,
			testId,
		},
		ref,
	) => {
		const shouldAnimate = typeof staggerIndex === 'number';
		const mergedStyle = shouldAnimate
			? {
					...style,
					...assignInlineVars({
						[staggerIndexVar]: String(staggerIndex),
					}),
				}
			: style;

		return (
			<TableRowContextProvider hover={hover} intent={intent}>
				<Box
					as="tr"
					ref={ref}
					display="contents"
					role="row"
					onClick={onClick}
					className={clsx(className, {
						[rowEntering]: shouldAnimate,
					})}
					style={mergedStyle}
					odComponent="table-row"
					testId={testId}
					{...dataAttrs({ hover, intent })}
				>
					{children}
				</Box>
			</TableRowContextProvider>
		);
	},
);

TableRow.displayName = 'TableRow';
