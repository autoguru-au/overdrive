import { ArrowsDownUpIcon } from '@autoguru/icons';
import clsx from 'clsx';
import type { AriaAttributes, MouseEventHandler, ReactNode } from 'react';
import * as React from 'react';
import { forwardRef } from 'react';

import type { TestIdProp } from '../../types';
import { Alignment, alignmentToFlexAlignment } from '../../utils';
import { Box, type BoxProps } from '../Box/Box';
import { inline } from '../Flex/flex';
import { Icon } from '../Icon/Icon';
import { Text } from '../Text/Text';

import * as styles from './TableHeadCell.css';
import { useTableContext } from './context';

type Sort = 'asc' | 'desc' | 'none';

type SortIconPosition = 'start' | 'end';

export interface TableHeadCellProps
	extends Partial<Pick<AriaAttributes, 'aria-label'>>,
		Pick<BoxProps, 'padding'>,
		TestIdProp {
	/**
	 * Horizontal alignment of the header content.
	 * Defaults to `'left'`.
	 */
	align?: Alignment;

	/**
	 * Current sort state of this column. Passing any value turns the header
	 * into a sort control and sets `aria-sort`; omit it for a plain header.
	 */
	sort?: Sort;

	/**
	 * Side of the label the sort icon sits on: `'start'` puts it before the
	 * label, `'end'` after. When omitted the side follows `align`: before the
	 * label for `'right'`, after it for `'left'` and `'center'`.
	 */
	sortIconPosition?: SortIconPosition;

	/** Click handler fired when a sortable header is activated. */
	onSort?: MouseEventHandler<HTMLTableCellElement>;

	/** Header content. Rendered inside a `Text` element. */
	children?: ReactNode;
}

const sortToAria = (sort: Sort): AriaAttributes['aria-sort'] => {
	if (sort === 'asc') return 'ascending';

	if (sort === 'desc') return 'descending';

	return 'none';
};

export const TableHeadCell = forwardRef<
	HTMLTableCellElement,
	TableHeadCellProps
>(
	(
		{
			align = 'left',
			onSort,
			sort,
			sortIconPosition = align === 'right' ? 'start' : 'end',
			padding: incomingPadding,
			'aria-label': ariaLabel,
			testId,
			children,
		},
		ref,
	) => {
		const tableContext = useTableContext();

		const padding = incomingPadding ?? tableContext?.padding ?? 'none';

		const shouldSort = typeof sort === 'string';

		const sorter = (
			<Icon
				icon={ArrowsDownUpIcon}
				size="small"
				className={clsx([
					styles.sorter.root,
					styles.sorter[sort ?? 'none'],
				])}
			/>
		);

		const child = (
			<div
				className={inline({
					gap: '1',
					align: alignmentToFlexAlignment(align),
					justify: 'center',
				})}
			>
				{sortIconPosition === 'start' && shouldSort ? sorter : null}
				<Text
					strong
					size="3"
					as="span"
					align={align}
					className={styles.text}
				>
					{children}
				</Text>
				{sortIconPosition === 'end' && shouldSort ? sorter : null}
			</div>
		);

		return (
			<Box
				as="th"
				ref={ref}
				role="columnheader"
				scope="col"
				display="flex"
				alignItems="center"
				justifyContent={alignmentToFlexAlignment(align)}
				padding={sort ? undefined : padding}
				borderBottomColor="strong"
				borderBottomWidth="1"
				aria-sort={shouldSort ? sortToAria(sort!) : undefined}
				aria-label={ariaLabel}
				className={tableContext.stickyHead ? styles.sticky : undefined}
				onClick={sort ? onSort : undefined}
				odComponent="table-head-cell"
				testId={testId}
			>
				{sort ? (
					<Box
						as="button"
						type="button"
						display="block"
						width="full"
						padding={padding}
						className={styles.sorterButton}
					>
						{child}
					</Box>
				) : (
					child
				)}
			</Box>
		);
	},
);

TableHeadCell.displayName = 'TableHeadCell';
