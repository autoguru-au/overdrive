import type { ClassValue } from 'clsx';
import React, { type FunctionComponent, type ReactNode } from 'react';

import type { TestIdProp } from '../../types';
import { useBox } from '../Box/useBox/useBox';

import * as styles from './DescriptionList.css';
import type { DescriptionListVariants } from './DescriptionList.css';
import { DescriptionListContext } from './context';

/** Where a value sits relative to its term. */
export type DescriptionListLayout = NonNullable<
	DescriptionListVariants['layout']
>;

/** The most columns of items the list lays out in. */
export type DescriptionListColumns = NonNullable<
	DescriptionListVariants['columns']
>;

/** The type scale and spacing of the list. */
export type DescriptionListSize = NonNullable<DescriptionListVariants['size']>;

export interface DescriptionListProps extends TestIdProp {
	/**
	 * `stacked` puts each value beneath its term. `inline` puts the value
	 * beside its term, on the same baseline, in a term column of fixed
	 * width. The column holds an everyday term of two or three words on one
	 * line, and a longer or translated term wraps inside it, so every value
	 * starts at the same place whatever the terms say. Where an item is too
	 * narrow to give the value room for a date or an identifier on one line,
	 * as on a narrow phone, the value drops beneath its term instead.
	 * @default 'stacked'
	 */
	layout?: DescriptionListLayout;
	/**
	 * The most columns of items, filled row by row in source order. The list
	 * drops to fewer columns on its own when its container is too narrow to
	 * keep each one readable — it follows the container, not the viewport.
	 * It needs a width to follow: where the parent shrinks the list to its
	 * content, as a flex row does, the count follows the copy instead, so let
	 * the list grow.
	 * @default 1
	 */
	columns?: DescriptionListColumns;
	/**
	 * The type scale and spacing, from the theme's text sizes: terms at size
	 * `3` and values at `4`, or `2` and `3` when `small`. `small` is for
	 * dense panels and side sheets, and narrows the `inline` term column to
	 * suit its smaller type.
	 * @default 'standard'
	 */
	size?: DescriptionListSize;
	/**
	 * The pairs, as `DescriptionListItem` elements. Anything else is not
	 * valid content for a `dl`.
	 */
	children: ReactNode;
	/**
	 * Additional class names for the `dl`, such as a margin utility.
	 * Overriding the list's own layout is not supported.
	 */
	className?: ClassValue;
}

/**
 * A list of terms and their values — the details of a vehicle, a booking, an
 * account — as a native description list.
 *
 * It renders a `dl`, and each `DescriptionListItem` renders a `div` holding
 * one `dt` and one `dd`, so assistive technology announces every value with
 * its term. It is not interactive and holds no state.
 *
 * All copy arrives through `DescriptionListItem`: pass terms already
 * translated, and values already formatted with `Intl`.
 */
export const DescriptionList: FunctionComponent<DescriptionListProps> = ({
	layout = 'stacked',
	columns = 1,
	size = 'standard',
	children,
	className,
	testId,
}) => {
	const { Component, componentProps } = useBox({
		as: 'dl',
		className: [styles.root({ layout, columns, size }), className],
		odComponent: 'description-list',
		testId,
	});

	return (
		<DescriptionListContext.Provider value={size}>
			<Component {...componentProps}>{children}</Component>
		</DescriptionListContext.Provider>
	);
};

DescriptionList.displayName = 'DescriptionList';
