import type { IconType } from '@autoguru/icons';
import { invariant } from '@autoguru/utilities';
import clsx from 'clsx';
import React from 'react';

import type { TestIdProp } from '../../types';
import { Box } from '../Box/Box';
import { Icon } from '../Icon/Icon';

import * as styles from './Badge.css';
import type { StyledBadgeProps } from './Badge.css';

type Colours = Exclude<StyledBadgeProps['colour'], undefined>;

export interface BadgeProps extends TestIdProp {
	/** The text content */
	label: string;
	/** The color of the badge */
	colour?: Colours;
	/** Override class name with additional styles */
	className?: string;
	/**
	 * The visual style of the badge. `outlined` draws a bordered badge on the
	 * default surface, where `colour` sets the border. It is as tall as the
	 * other looks and wider by its border
	 */
	look?: 'standard' | 'inverted' | 'outlined';
	/** Select the badge size */
	size?: StyledBadgeProps['size'];
	/**
	 * An icon shown beside the label. It is decorative: the label stays the
	 * accessible text, and the icon takes the label's colour
	 */
	icon?: IconType;
	/**
	 * Which side of the label the icon sits on. `start` is before the label in
	 * the reading direction, and `end` after it
	 * @default 'start'
	 */
	iconPosition?: 'start' | 'end';
}

/**
 * The Badge component displays a label using intentional colour themes. The colours and sizes are configuable.
 *
 * To apply badge styling to an element directly the `styledBadge` recipe can be used.
 */
export const Badge = ({
	label,
	colour = 'neutral',
	look = 'standard',
	size = 'standard',
	className,
	testId,
	icon,
	iconPosition = 'start',
}: BadgeProps) => {
	invariant(
		['string', 'number'].includes(typeof label),
		'Badge `label` can only contain strings or numbers',
	);

	const badgeStyle =
		look === 'outlined'
			? styles.styledOutlinedBadge({ colour, size })
			: styles.styledBadge({
					colour,
					inverted: look === 'inverted',
					size,
				});

	if (!icon) {
		return (
			<Box
				className={clsx([badgeStyle, className])}
				borderRadius="1"
				odComponent="badge"
				testId={testId}
			>
				{label}
			</Box>
		);
	}

	const glyph = <Icon icon={icon} size="100%" className={styles.icon} />;

	return (
		<Box
			className={clsx([badgeStyle, styles.withIcon({ size }), className])}
			borderRadius="1"
			odComponent="badge"
			testId={testId}
		>
			{iconPosition === 'start' && glyph}
			<span className={styles.iconLabel}>{label}</span>
			{iconPosition === 'end' && glyph}
		</Box>
	);
};

Badge.displayName = 'Badge';
