import clsx from 'clsx';
import React, { type FunctionComponent, type ReactNode } from 'react';

import type { TestIdProp } from '../../types';
import { dataAttrs } from '../../utils/dataAttrs';
import { useBox } from '../Box/useBox/useBox';
import { Text } from '../Text/Text';

import * as styles from './ActivityBadge.css';

/** The activity a badge reports: `active` is green, `pending` amber, `inactive` red. */
export type ActivityBadgeStatus = NonNullable<
	styles.StyledActivityBadgeProps['status']
>;

/**
 * Label content the type can tell is there: any node except `null`,
 * `undefined` and booleans, which React renders as nothing. An empty string
 * or an empty fragment passes the type and still draws nothing.
 */
export type ActivityBadgeLabel = Exclude<ReactNode, boolean | null | undefined>;

/** ActivityBadge props. The status is always shown in words: `label` is required. */
export interface ActivityBadgeProps extends TestIdProp {
	/** Activity status. It sets the dot: `active` green, `pending` amber, `inactive` red. */
	status: ActivityBadgeStatus;
	/**
	 * The status in words, shown beside the dot. Colour alone never carries
	 * the status, so it is required and the dot is decorative. Keep it to text
	 * when an `aria-label` is passed as well: the label is then hidden from
	 * assistive technology, so a link or a button inside it would be lost.
	 */
	label: ActivityBadgeLabel;
	/**
	 * The status in words for assistive technology, read in place of the
	 * visible `label`.
	 */
	'aria-label'?: string;
	/**
	 * Secondary text after the label, such as how long ago the status
	 * changed. Format it for the reader's locale before passing it in, for
	 * example with `Intl.RelativeTimeFormat`.
	 */
	detail?: ReactNode;
	/** Additional class names merged after the component's own styles. */
	className?: string;
}

/** Whether React draws anything for this node. */
const draws = (node: ReactNode) =>
	node !== undefined &&
	node !== null &&
	typeof node !== 'boolean' &&
	node !== '';

/**
 * ActivityBadge is a small coloured dot that reports whether something is
 * active, pending or inactive, with the status in words beside it.
 *
 * The dot is never the only signal. The type requires a visible `label`, and
 * the dot beside it is decorative. The type cannot see copy that draws
 * nothing, such as an empty string, which still leaves a bare dot, so make
 * sure the copy is there.
 *
 * All copy comes from the caller. The dot holds a fixed box and the text one
 * line, so changing the status moves nothing around the badge.
 */
export const ActivityBadge: FunctionComponent<ActivityBadgeProps> = ({
	status,
	label,
	detail,
	'aria-label': ariaLabel,
	className,
	testId,
}) => {
	const hasLabel = draws(label);
	const hasDetail = draws(detail);
	const isNamed = Boolean(ariaLabel);

	const { Component, componentProps } = useBox({
		as: 'span',
		className: clsx(styles.root, className),
		odComponent: 'activity-badge',
		testId,
		...dataAttrs({ status }),
	});

	return (
		<Component {...componentProps}>
			<span
				className={styles.indicator}
				{...(isNamed
					? { 'aria-label': ariaLabel, role: 'img' }
					: { 'aria-hidden': true })}
			>
				<span className={styles.dot({ status })} />
			</span>
			{hasLabel || hasDetail ? (
				<span className={styles.content}>
					{hasLabel ? (
						<Text
							aria-hidden={isNamed || undefined}
							className={styles.text}
							color="primary"
							size="3"
						>
							{label}
						</Text>
					) : null}
					{hasDetail ? (
						<Text
							className={styles.text}
							color="secondary"
							size="3"
						>
							{detail}
						</Text>
					) : null}
				</span>
			) : null}
		</Component>
	);
};

ActivityBadge.displayName = 'ActivityBadge';
