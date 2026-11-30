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

interface ActivityBadgeBaseProps extends TestIdProp {
	/** Activity status. It sets the dot: `active` green, `pending` amber, `inactive` red. */
	status: ActivityBadgeStatus;
	/**
	 * Secondary text after the label, such as how long ago the status
	 * changed. Format it for the reader's locale before passing it in, for
	 * example with `Intl.RelativeTimeFormat`.
	 */
	detail?: ReactNode;
	/** Additional class names merged after the component's own styles. */
	className?: string;
}

interface ActivityBadgeVisibleLabelProps {
	/**
	 * The status in words, shown beside the dot. Colour alone never carries
	 * the status, so a badge needs this or an `aria-label`. Keep it to text
	 * when an `aria-label` is passed as well: the label is then hidden from
	 * assistive technology, so a link or a button inside it would be lost.
	 */
	label: ActivityBadgeLabel;
	/**
	 * The status in words for assistive technology. With a visible `label`
	 * it is optional and is read in place of the label.
	 */
	'aria-label'?: string;
}

interface ActivityBadgeAccessibleLabelProps {
	/** Leave out, or pass nothing to draw, to show the dot on its own. */
	label?: ReactNode;
	/**
	 * The status in words for assistive technology. Required when there is
	 * no visible `label`: it becomes the name of the dot.
	 */
	'aria-label': string;
}

/**
 * ActivityBadge props. The status has to be readable as text, so the type
 * asks for a visible `label`, an `aria-label`, or both.
 */
export type ActivityBadgeProps = ActivityBadgeBaseProps &
	(ActivityBadgeVisibleLabelProps | ActivityBadgeAccessibleLabelProps);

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
 * The dot is never the only signal. Pass the status as a visible `label`, or
 * as an `aria-label` where the dot stands alone; the type refuses a badge that
 * passes neither. It cannot see copy that draws nothing, such as an empty
 * string, which still leaves a bare dot, so make sure the copy is there. A dot on its own gives sighted people
 * nothing but its hue, so keep it for places where the status is also written
 * nearby.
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
