import type { IconType } from '@autoguru/icons';
import { invariant, warning } from '@autoguru/utilities';
import clsx from 'clsx';
import React, { cloneElement } from 'react';

import type { TestIdProp } from '../../types';
import { Box } from '../Box/Box';
import { Icon } from '../Icon/Icon';

import * as styles from './Badge.css';
import type { StyledBadgeProps } from './Badge.css';

type Colours = Exclude<StyledBadgeProps['colour'], undefined>;

interface BadgeBaseProps extends TestIdProp {
	/** The text content */
	label: string;
	/**
	 * The colour of the badge. It sets the fill in the `standard` and
	 * `inverted` looks, the border in `outlined` and the icon in `ghost`
	 * @default 'neutral'
	 */
	colour?: Colours;
	/** Override class name with additional styles */
	className?: string;
	/**
	 * Select the badge size
	 * @default 'standard'
	 */
	size?: StyledBadgeProps['size'];
	/**
	 * Which side of the label the icon sits on. `start` is before the label in
	 * the reading direction, and `end` after it
	 * @default 'start'
	 */
	iconPosition?: 'start' | 'end';
	/**
	 * Sets the label in uppercase. Pass `false` to show the label in the case
	 * it was given, with the newer sizes and colours that go with it. A ghost
	 * label is never uppercase; `false` only gives it the newer sizes
	 * @default true
	 */
	uppercase?: boolean;
}

interface BadgeSurfaceProps {
	/**
	 * The visual style of the badge. `outlined` draws a bordered badge on the
	 * default surface, where `colour` sets the border. It is as tall as the
	 * other looks and wider by its border. `ghost` has no fill and no border
	 * and needs an `icon`
	 * @default 'standard'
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
	 * The ghost look: no fill and no border. The label is set in sentence case
	 * and secondary ink, and `colour` tints the icon only, so the label alone
	 * must carry the meaning
	 */
	look: 'ghost';
	/**
	 * The icon a ghost badge needs: it is the only part that carries `colour`.
	 * It is decorative, so the label stays the accessible text
	 */
	icon: IconType;
}

export type BadgeProps = BadgeBaseProps & (BadgeSurfaceProps | BadgeGhostProps);

/**
 * The Badge component shows a short status or identifier label, in a choice of
 * colours, looks and sizes, with an optional icon.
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
	uppercase = true,
}: BadgeProps) => {
	invariant(
		['string', 'number'].includes(typeof label),
		'Badge `label` can only contain strings or numbers',
	);
	warning(
		look !== 'ghost' || Boolean(icon),
		'Badge `look="ghost"` needs an `icon`: without one it is plain grey text',
	);

	const recipes = uppercase
		? {
				filled: styles.styledBadge,
				outlined: styles.styledOutlinedBadge,
				ghost: styles.styledGhostBadge,
			}
		: {
				filled: styles.styledSentenceBadge,
				outlined: styles.styledOutlinedSentenceBadge,
				ghost: styles.styledGhostSentenceBadge,
			};

	const badgeStyle = {
		outlined: () => recipes.outlined({ colour, size }),
		ghost: () => recipes.ghost({ size }),
		standard: () => recipes.filled({ colour, inverted: false, size }),
		inverted: () => recipes.filled({ colour, inverted: true, size }),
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
			icon={cloneElement(icon, { 'aria-label': undefined }) as IconType}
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
