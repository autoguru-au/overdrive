import { globalLayer, style, styleVariants } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { LAYER_ORDER, cssLayerComponent } from '../../styles/layers.css';
import { MOTION_OK } from '../../styles/motion.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

globalLayer(LAYER_ORDER);

/**
 * The avatar boxes are 24, 48 and 64 pixels, straight from the space scale.
 */
const BOX_SIZE = {
	small: vars.space['6'],
	medium: vars.space['9'],
	large: vars.space['10'],
};

/** The clear space a `padded` avatar keeps on each side: 8, 12 and 16 pixels. */
const PADDING = {
	small: vars.space['2'],
	medium: vars.space['3'],
	large: vars.space['4'],
};

/**
 * The whole avatar: a fixed square that reserves its room and holds the frame.
 * It sets its size outright, so a flex or grid parent cannot stretch it.
 */
export const root = style({
	'@layer': {
		[cssLayerComponent]: {
			boxSizing: 'border-box',
			display: 'inline-flex',
			flexShrink: 0,
			// Centres the avatar on the text of a line it is set in.
			verticalAlign: 'middle',
		},
	},
});

/** The size of an avatar with no padding: that of its frame. */
export const bareSize = styleVariants(BOX_SIZE, (size) => ({
	'@layer': {
		[cssLayerComponent]: {
			blockSize: size,
			inlineSize: size,
		},
	},
}));

/** The size of a `padded` avatar: its frame and the clear space around it. */
export const paddedSize = styleVariants(PADDING, (padding, size) => {
	const outer = `calc(${BOX_SIZE[size]} + 2 * ${padding})`;

	return {
		'@layer': {
			[cssLayerComponent]: {
				blockSize: outer,
				inlineSize: outer,
				padding,
			},
		},
	};
});

/**
 * The visible avatar: a fixed square with the fallback and the image laid over
 * it. Nothing inside it is in flow, so neither its size nor its baseline
 * depends on what it shows. An image loading or failing repaints it and moves
 * nothing, and avatars showing initials, an icon or an image all line up.
 */
export const frame = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				backgroundColor: vars.color.background.emphasisInactive,
				borderColor: vars.color.border.default,
				borderStyle: 'solid',
				borderWidth: vars.border.width['1'],
				boxSizing: 'border-box',
				color: vars.color.foreground.secondary,
				display: 'block',
				flexShrink: 0,
				overflow: 'hidden',
				position: 'relative',
			},
		},
	},

	variants: {
		size: {
			small: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: BOX_SIZE.small,
						inlineSize: BOX_SIZE.small,
					},
				},
			},
			medium: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: BOX_SIZE.medium,
						inlineSize: BOX_SIZE.medium,
					},
				},
			},
			large: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: BOX_SIZE.large,
						inlineSize: BOX_SIZE.large,
					},
				},
			},
		},

		shape: {
			circle: {
				'@layer': {
					[cssLayerComponent]: {
						borderRadius: vars.border.radius.pill,
					},
				},
			},
			square: {
				'@layer': {
					[cssLayerComponent]: {
						borderRadius: vars.border.radius.small,
					},
				},
			},
		},
	},

	// A `small` square takes the tighter corner, 4 pixels against 8, so it
	// reads as the same shape as the two larger sizes. Both radii are ones a
	// flat theme squares off together, so the sizes never disagree.
	compoundVariants: [
		{
			variants: { shape: 'square', size: 'small' },
			style: {
				'@layer': {
					[cssLayerComponent]: {
						borderRadius: vars.border.radius.xsmall,
					},
				},
			},
		},
	],

	defaultVariants: {
		size: 'medium',
		shape: 'circle',
	},
});

export type AvatarVariants = NonNullable<RecipeVariants<typeof frame>>;

/**
 * Initials fill the frame and sit centred in it on one line. The component
 * draws them only when there are two characters at most, which fit every
 * frame whole.
 */
export const initials = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			display: 'flex',
			inset: 0,
			justifyContent: 'center',
			position: 'absolute',
			whiteSpace: 'nowrap',
		},
	},
});

/**
 * The icon sits centred in the frame and takes half of it at `medium` and
 * `large`: 24 and 32 pixels. At `small` it keeps the theme's smallest icon
 * size, 16 pixels, below which the glyph stops reading.
 */
export const icon = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				inset: 0,
				margin: 'auto',
				position: 'absolute',
			},
		},
	},

	variants: {
		size: {
			small: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: vars.icon.size.small,
						inlineSize: vars.icon.size.small,
					},
				},
			},
			medium: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: vars.space['6'],
						inlineSize: vars.space['6'],
					},
				},
			},
			large: {
				'@layer': {
					[cssLayerComponent]: {
						blockSize: vars.icon.size.large,
						inlineSize: vars.icon.size.large,
					},
				},
			},
		},
	},

	defaultVariants: {
		size: 'medium',
	},
});

/**
 * The image covers the frame, over the fallback. It is clear until it has
 * loaded, so the fallback is never half covered, then fades in over it. An
 * image the browser already holds is loaded before the avatar is first
 * painted, and is simply there. Opacity only, so the frame never moves; none
 * at all for a reader who has asked for less motion.
 */
export const image = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				blockSize: '100%',
				display: 'block',
				inlineSize: '100%',
				inset: 0,
				objectFit: 'cover',
				opacity: 0,
				position: 'absolute',
				'@media': {
					[MOTION_OK]: {
						transition: `opacity ${vars.animation.duration.medium} ${vars.animation.easing.decelerate}`,
					},
				},
			},
		},
	},

	variants: {
		loaded: {
			// The backdrop behind an image with transparent areas: the page
			// colour, which is what a logo is drawn to sit on. It waits for
			// the image, because a background paints whether or not there is
			// an image to go with it, and would hide the fallback from an
			// image that is still loading or has failed.
			true: {
				'@layer': {
					[cssLayerComponent]: {
						backgroundColor: vars.color.background.default,
						opacity: 1,
					},
				},
			},
			false: {},
		},
	},

	defaultVariants: {
		loaded: false,
	},
});
