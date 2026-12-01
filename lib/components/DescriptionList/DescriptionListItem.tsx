import React, { type FunctionComponent, type ReactNode } from 'react';

import type { TestIdProp } from '../../types';
import { useBox } from '../Box/useBox/useBox';

import * as styles from './DescriptionList.css';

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
 * repeat on each item. Outside a `DescriptionList` it is not laid out
 * as a term and value pair.
 */
export const DescriptionListItem: FunctionComponent<
	DescriptionListItemProps
> = ({ term, children, testId }) => {
	const { Component, componentProps } = useBox({
		as: 'div',
		className: styles.item,
		odComponent: 'description-list-item',
		testId,
	});

	return (
		<Component {...componentProps}>
			<dt className={styles.term}>{term}</dt>
			<dd className={styles.details}>{children}</dd>
		</Component>
	);
};

DescriptionListItem.displayName = 'DescriptionListItem';
