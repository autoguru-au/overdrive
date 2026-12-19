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
	 * other looks and wider by its border. `ghost` has no fill and no border:
	 * the label stays in secondary ink and `colour` tints the icon only
	 */
	look?: 'standard' | 'inverted' | 'outlined' | 'ghost';
	/** Select the badge size */
	size?: StyledBadgeProps['size'];
	/**
	 * An icon shown beside the label. It is decorative: the label stays the
	 * accessible text. The icon takes the label's colour, except in the
	 * `ghost` look, where it takes `colour`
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

	const badgeStyle = {
		outlined: () => styles.styledOutlinedBadge({ colour, size }),
		ghost: () => styles.styledGhostBadge({ size }),
		standard: () => styles.styledBadge({ colour, inverted: false, size }),
		inverted: () => styles.styledBadge({ colour, inverted: true, size }),
	}[look]();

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

	const glyph = (
		<Icon
			icon={icon}
			size="100%"
			className={clsx(
				styles.icon,
				look === 'ghost' && styles.ghostIcon({ colour }),
			)}
		/>
	);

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
