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
 * passes the type; the badge then draws nothing at all.
 */
export type ActivityBadgeLabel = Exclude<ReactNode, boolean | null | undefined>;

/** ActivityBadge props. The status is always shown in words: `label` is required. */
export interface ActivityBadgeProps extends TestIdProp {
	/** Activity status. It sets the dot: `active` green, `pending` amber, `inactive` red. */
	status: ActivityBadgeStatus;
	/**
	 * The status in words, shown beside the dot. Colour alone never carries
	 * the status, so it is required. It is the badge's only name for
	 * assistive technology; the dot is decorative and hidden from it.
	 */
	label: ActivityBadgeLabel;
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
 * The dot is never the only signal. The type requires a visible `label`, which
 * is the badge's only name, and the dot beside it is decorative. The type
 * cannot see copy that draws nothing, such as an empty string: then the badge
 * draws nothing at all, never a bare dot, so make sure the copy is there.
 *
 * All copy comes from the caller. The dot holds a fixed box and the text one
 * line, so changing the status moves nothing around the badge.
 */
export const ActivityBadge: FunctionComponent<ActivityBadgeProps> = ({
	status,
	label,
	detail,
	className,
	testId,
}) => {
	const hasLabel = draws(label);
	const hasDetail = draws(detail);

	const { Component, componentProps } = useBox({
		as: 'span',
		className: clsx(styles.root, className),
		odComponent: 'activity-badge',
		testId,
		...dataAttrs({ status }),
	});

	// A dot with no words beside it would carry the status by colour alone
	// and have no name, so without a label nothing is drawn at all.
	if (!hasLabel) return null;

	return (
		<Component {...componentProps}>
			<span aria-hidden className={styles.indicator}>
				<span className={styles.dot({ status })} />
			</span>
			<span className={styles.content}>
				<Text className={styles.text} color="primary" size="3">
					{label}
				</Text>
				{hasDetail ? (
					<Text className={styles.text} color="secondary" size="2">
						{detail}
					</Text>
				) : null}
			</span>
		</Component>
	);
};

ActivityBadge.displayName = 'ActivityBadge';
