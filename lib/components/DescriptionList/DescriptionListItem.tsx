import clsx from 'clsx';
import React, {
	type FunctionComponent,
	type ReactNode,
	useContext,
} from 'react';

import { typography } from '../../styles/typography';
import type { TestIdProp } from '../../types';
import { useBox } from '../Box/useBox/useBox';

import * as styles from './DescriptionList.css';
import { DescriptionListContext } from './context';

/** The theme text size of a term and of a value, at each list size. */
const TEXT_SIZE = {
	standard: { term: '3', value: '4' },
	small: { term: '2', value: '3' },
} as const;

export interface DescriptionListItemProps extends TestIdProp {
	/**
	 * What the value is — its label. Pass it already translated. A term
	 * longer than its cell wraps inside the cell.
	 */
	term: ReactNode;
	/**
	 * The value. Pass numbers, dates and currency already formatted with
	 * `Intl`. Any content works — text, a link, several lines. One line at
	 * the list's size is always reserved, so a one-line value that loads late
	 * does not change the height of the list.
	 */
	children: ReactNode;
}

/**
 * One term and its value, for use inside `DescriptionList`.
 *
 * It renders the `div` that HTML allows around a `dt` and `dd` pair, and
 * takes its layout and size from the list around it — there is nothing to
 * repeat on each item. Terms are secondary and values primary text, set
 * with the same `typography()` utility as `Text`. Outside a
 * `DescriptionList` it is not laid out as a term and value pair.
 */
export const DescriptionListItem: FunctionComponent<
	DescriptionListItemProps
> = ({ term, children, testId }) => {
	const size = useContext(DescriptionListContext);
	const { Component, componentProps } = useBox({
		as: 'div',
		className: styles.item,
		odComponent: 'description-list-item',
		testId,
	});

	return (
		<Component {...componentProps}>
			<dt
				className={clsx(
					styles.term,
					typography({
						color: 'secondary',
						size: TEXT_SIZE[size].term,
					}),
				)}
			>
				{term}
			</dt>
			<dd
				className={clsx(
					styles.details,
					typography({
						color: 'primary',
						size: TEXT_SIZE[size].value,
					}),
				)}
			>
				{children}
			</dd>
		</Component>
	);
};

DescriptionListItem.displayName = 'DescriptionListItem';
