import type { IconType } from '@autoguru/icons';
import { invariant, warning } from '@autoguru/utilities';
import clsx from 'clsx';
import React from 'react';

import type { TestIdProp } from '../../types';
import { Box } from '../Box/Box';
import { Icon } from '../Icon/Icon';

import * as styles from './Badge.css';
import type { StyledBadgeProps } from './Badge.css';

type Colours = Exclude<StyledBadgeProps['colour'], undefined>;

interface BadgeBaseProps extends TestIdProp {
	/** The text content */
	label: string;
	/** The color of the badge */
	colour?: Colours;
	/** Override class name with additional styles */
	className?: string;
	/** Select the badge size */
	size?: StyledBadgeProps['size'];
	/**
	 * Which side of the label the icon sits on. `start` is before the label in
	 * the reading direction, and `end` after it
	 * @default 'start'
	 */
	iconPosition?: 'start' | 'end';
}

interface BadgeSurfaceProps {
	/**
	 * The visual style of the badge. `outlined` draws a bordered badge on the
	 * default surface, where `colour` sets the border. It is as tall as the
	 * other looks and wider by its border. `ghost` has no surface and needs an
	 * `icon`
	 */
	look?: 'standard' | 'inverted' | 'outlined';
	/**
	 * An icon shown beside the label. It is decorative: the label stays the
	 * accessible text, and the icon takes the label's colour
	 */
	icon?: IconType;
}

interface BadgeGhostProps {
	/**
	 * The ghost look: no surface and no inline padding, a secondary label, and
	 * an icon in the badge's colour. The label alone must carry the meaning
	 */
	look: 'ghost';
	/**
	 * The icon a ghost badge needs: it is the only part that carries `colour`.
	 * It is decorative, so the label stays the accessible text
	 */
	icon: IconType;
}

export type BadgeProps = BadgeBaseProps & (BadgeSurfaceProps | BadgeGhostProps);

const styleOf = ({
	colour,
	look,
	size,
}: Required<Pick<BadgeProps, 'colour' | 'look' | 'size'>>) => {
	switch (look) {
		case 'ghost': {
			return styles.styledGhostBadge({ size });
		}
		case 'outlined': {
			return styles.styledOutlinedBadge({ colour, size });
		}
		default: {
			return styles.styledBadge({
				colour,
				inverted: look === 'inverted',
				size,
			});
		}
	}
};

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
	warning(
		look !== 'ghost' || Boolean(icon),
		'Badge `look="ghost"` needs an `icon`: without one it is plain grey text',
	);

	const badgeStyle = styleOf({ colour, look, size });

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
