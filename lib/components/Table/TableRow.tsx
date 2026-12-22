import { CaretDownIcon } from '@autoguru/icons';
import { assignInlineVars } from '@vanilla-extract/dynamic';
import clsx from 'clsx';
import * as React from 'react';
import {
	Children,
	forwardRef,
	isValidElement,
	MouseEvent,
	MouseEventHandler,
	ReactNode,
	useId,
} from 'react';

import type { TestIdProp } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { Box } from '../Box/Box';
import { Icon } from '../Icon/Icon';

import { TableCell } from './TableCell';
import {
	contentCell,
	expandButton,
	expandCaret,
	rowEntering,
	staggerIndex as staggerIndexVar,
} from './TableRow.css';
import {
	TableChildRowContextProvider,
	type TableRowContext,
	TableRowContextProvider,
	useTableChildRowContext,
	useTableContext,
} from './context';

interface TableRowBaseProps extends TestIdProp {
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
	 * left edge of the row's first cell, as in `Alert`, and mirrors the value to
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

	/**
	 * Whether the row's `childRows` are shown. Controlled: pair it with
	 * `onExpandedChange` and keep the state keyed by row id, so it survives
	 * sorting and filtering. Defaults to `false`.
	 */
	expanded?: boolean;

	/**
	 * Called with the next `expanded` value when the disclosure button or the
	 * row is clicked.
	 */
	onExpandedChange?: (expanded: boolean) => void;

	/**
	 * The child rows shown under this row while it is expanded: an array of
	 * `TableRow` elements, each with a `key`, in the order they should appear.
	 * Pass the array itself, not a Fragment around it.
	 * Each must start with no leading cell of its own; it gets an empty one so
	 * its columns line up. Collapsed, they are not rendered at all, so they
	 * are absent from the accessibility tree.
	 */
	childRows?: ReactNode;

	/**
	 * Free content shown under this row while it is expanded, such as a
	 * description, a card or a form. It renders in one full-width row whose
	 * single cell spans every column, below any `childRows`. Like
	 * `childRows`, it is not rendered while the row is collapsed, and the
	 * disclosure button's `aria-controls` points at it while it is open.
	 *
	 * A click inside it never toggles the row. It takes the child-row
	 * background and no hover wash, and gets the table's cell padding.
	 */
	expandedContent?: ReactNode;

	/** Custom className applied to the underlying `<tr>` element. */
	className?: string;

	/** Inline style applied to the underlying `<tr>` element. */
	style?: React.CSSProperties;

	/** The cells of the row - `TableCell` or `TableHeadCell` elements. */
	children: ReactNode | ReactNode[];
}

interface ExpandableTableRowProps {
	/**
	 * Opt-in expansion. `true` renders a leading cell holding a disclosure
	 * button, and a click anywhere else on the row toggles it too. `false`
	 * renders the same leading cell empty, so a row with nothing to expand
	 * lines up with rows that have. Omit it for a table with no expandable rows.
	 *
	 * The leading cell is an extra column: add a track for it to the `Table`'s
	 * `columnTemplate`, and a `TableHeadCell` holding a visually hidden label
	 * to the header row, so the column header has a name.
	 *
	 * A click on a button, link or form control inside the row does not toggle
	 * it. Calling `event.preventDefault()` in this row's own `onClick` stops a
	 * row click from toggling; the disclosure button always toggles.
	 *
	 * Ignored on a child row: tables nest one level only.
	 */
	expandable: true;

	/**
	 * The accessible name of the disclosure button. It does not change with
	 * the state: `aria-expanded` announces that. Every expandable row shows
	 * the same button, so name the row it acts on, such as
	 * `"Payments in 1HGCM82605069"`. Pass it translated.
	 * Required on an expandable row.
	 */
	expandLabel: string;
}

interface PlainTableRowProps {
	/**
	 * Opt-in expansion. `true` renders a leading cell holding a disclosure
	 * button, and a click anywhere else on the row toggles it too. `false`
	 * renders the same leading cell empty, so a row with nothing to expand
	 * lines up with rows that have. Omit it for a table with no expandable rows.
	 *
	 * The leading cell is an extra column: add a track for it to the `Table`'s
	 * `columnTemplate`, and a `TableHeadCell` holding a visually hidden label
	 * to the header row, so the column header has a name.
	 *
	 * A click on a button, link or form control inside the row does not toggle
	 * it. Calling `event.preventDefault()` in this row's own `onClick` stops a
	 * row click from toggling; the disclosure button always toggles.
	 *
	 * Ignored on a child row: tables nest one level only.
	 */
	expandable?: false;

	/**
	 * The accessible name of the disclosure button. It does not change with
	 * the state: `aria-expanded` announces that. Every expandable row shows
	 * the same button, so name the row it acts on, such as
	 * `"Payments in 1HGCM82605069"`. Pass it translated.
	 * Required on an expandable row.
	 */
	expandLabel?: string;
}

export type TableRowProps = TableRowBaseProps &
	(ExpandableTableRowProps | PlainTableRowProps);

const INTERACTIVE =
	'a[href], button, input, select, textarea, summary, [role="button"], [role="link"], [role="checkbox"], [role="menuitem"]';

const fromInteractiveChild = (event: MouseEvent<HTMLTableRowElement>) => {
	const target = event.target as Element;
	const control = target.closest(INTERACTIVE);
	return control !== null && event.currentTarget.contains(control);
};

interface ExpandToggleProps {
	label: string;
	expanded: boolean;
	controls: string;
	onToggle: () => void;
}

const ExpandToggle = ({
	label,
	expanded,
	controls,
	onToggle,
}: ExpandToggleProps) => (
	<Box
		as="button"
		type="button"
		display="flex"
		alignItems="center"
		justifyContent="center"
		padding="1"
		aria-label={label}
		aria-expanded={expanded}
		aria-controls={controls || undefined}
		className={expandButton}
		onClick={(event: MouseEvent<HTMLButtonElement>) => {
			event.stopPropagation();
			onToggle();
		}}
	>
		<Icon icon={CaretDownIcon} size="small" className={expandCaret} />
	</Box>
);

ExpandToggle.displayName = 'ExpandToggle';

const ContentRow = ({ id, children }: { id: string; children: ReactNode }) => {
	const tableContext = useTableContext();

	return (
		<Box
			as="tr"
			id={id}
			display="contents"
			role="row"
			odComponent="table-row-content"
			{...dataAttrs({ child: true })}
		>
			<Box
				as="td"
				role="gridcell"
				padding={tableContext.padding ?? 'none'}
				borderBottomWidth="1"
				className={contentCell}
			>
				<TableChildRowContextProvider value={null}>
					{children}
				</TableChildRowContextProvider>
			</Box>
		</Box>
	);
};

ContentRow.displayName = 'TableRowContent';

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
			expandable: incomingExpandable,
			expanded: incomingExpanded = false,
			onExpandedChange,
			childRows,
			expandedContent,
			expandLabel,
			testId,
		},
		ref,
	) => {
		const id = useId();
		const childRow = useTableChildRowContext();
		const isChild = childRow !== null;
		const expandable = isChild ? undefined : incomingExpandable;
		const expanded = Boolean(expandable && incomingExpanded);
		const hasLeadingCell = isChild || expandable !== undefined;
		const childRowList = expanded ? Children.toArray(childRows) : [];

		const shouldAnimate = typeof staggerIndex === 'number';
		const mergedStyle = shouldAnimate
			? {
					...style,
					...assignInlineVars({
						[staggerIndexVar]: String(staggerIndex),
					}),
				}
			: style;

		const handleClick = (event: MouseEvent<HTMLTableRowElement>) => {
			onClick?.(event);
			if (!event.defaultPrevented && !fromInteractiveChild(event)) {
				onExpandedChange?.(!expanded);
			}
		};

		const childRowId = (index: number) => `${id}-child-${index}`;
		const contentRowId = `${id}-content`;
		const hasContent =
			expanded &&
			expandedContent !== undefined &&
			expandedContent !== null;
		const controlledIds = [
			...childRowList.map((_, index) => childRowId(index)),
			...(hasContent ? [contentRowId] : []),
		];

		return (
			<>
				<TableRowContextProvider hover={hover} intent={intent}>
					<Box
						as="tr"
						ref={ref}
						id={childRow?.id}
						display="contents"
						role="row"
						onClick={expandable ? handleClick : onClick}
						className={clsx(className, {
							[rowEntering]: shouldAnimate,
						})}
						style={mergedStyle}
						odComponent="table-row"
						testId={testId}
						{...dataAttrs({
							hover,
							intent,
							expandable,
							expanded,
							child: isChild,
						})}
					>
						{hasLeadingCell ? (
							<TableCell>
								{expandable ? (
									<ExpandToggle
										label={expandLabel ?? ''}
										expanded={expanded}
										onToggle={() =>
											onExpandedChange?.(!expanded)
										}
										controls={controlledIds.join(' ')}
									/>
								) : null}
							</TableCell>
						) : null}
						<TableChildRowContextProvider value={null}>
							{children}
						</TableChildRowContextProvider>
					</Box>
				</TableRowContextProvider>
				{childRowList.map((row, index) => (
					<TableChildRowContextProvider
						key={
							isValidElement(row) && row.key !== null
								? row.key
								: index
						}
						value={{ id: childRowId(index) }}
					>
						{row}
					</TableChildRowContextProvider>
				))}
				{hasContent ? (
					<ContentRow id={contentRowId}>{expandedContent}</ContentRow>
				) : null}
			</>
		);
	},
);

TableRow.displayName = 'TableRow';
