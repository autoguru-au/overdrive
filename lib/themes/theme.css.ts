import { createGlobalThemeContract, style } from '@vanilla-extract/css';

import type { TokensFromContract } from './helpers';
import { buildColourGamut } from './makeTheme';

import type { ColourMap } from '.';

const colours = {
	gray: {
		'900': 'color-gamut-gray-900',
		'800': 'color-gamut-gray-800',
		'700': 'color-gamut-gray-700',
		'600': 'color-gamut-gray-600',
		'500': 'color-gamut-gray-500',
		'400': 'color-gamut-gray-400',
		'300': 'color-gamut-gray-300',
		'200': 'color-gamut-gray-200',
		'100': 'color-gamut-gray-100',
	},
	green: {
		'900': 'color-gamut-green-900',
		'800': 'color-gamut-green-800',
		'700': 'color-gamut-green-700',
		'600': 'color-gamut-green-600',
		'500': 'color-gamut-green-500',
		'400': 'color-gamut-green-400',
		'300': 'color-gamut-green-300',
		'200': 'color-gamut-green-200',
		'100': 'color-gamut-green-100',
	},
	blue: {
		'900': 'color-gamut-blue-900',
		'800': 'color-gamut-blue-800',
		'700': 'color-gamut-blue-700',
		'600': 'color-gamut-blue-600',
		'500': 'color-gamut-blue-500',
		'400': 'color-gamut-blue-400',
		'300': 'color-gamut-blue-300',
		'200': 'color-gamut-blue-200',
		'100': 'color-gamut-blue-100',
	},
	yellow: {
		'900': 'color-gamut-yellow-900',
		'800': 'color-gamut-yellow-800',
		'700': 'color-gamut-yellow-700',
		'600': 'color-gamut-yellow-600',
		'500': 'color-gamut-yellow-500',
		'400': 'color-gamut-yellow-400',
		'300': 'color-gamut-yellow-300',
		'200': 'color-gamut-yellow-200',
		'100': 'color-gamut-yellow-100',
	},
	red: {
		'900': 'color-gamut-red-900',
		'800': 'color-gamut-red-800',
		'700': 'color-gamut-red-700',
		'600': 'color-gamut-red-600',
		'500': 'color-gamut-red-500',
		'400': 'color-gamut-red-400',
		'300': 'color-gamut-red-300',
		'200': 'color-gamut-red-200',
		'100': 'color-gamut-red-100',
	},
} satisfies ColourMap;

export type Colours = typeof colours;

const coloursWithWhite = {
	...colours,
	white: 'color-gamut-white',
} satisfies ColourMap;

/**
 * Overdrive master theme contract is IN TRANSISTION. Where values are present, they create a global CSS var
 * mapping for the corresponding key. Where values are null, these keys are being phased out and do not exist
 * in global CSS vars.
 */
const THEME_CONTRACT = {
	mode: 'mode',
	body: {
		backgroundColour: 'body-background-colour',
		colour: 'body-colour',
	},
	contentWidth: {
		small: 'content-width-sm',
		medium: 'content-width-md',
		large: 'content-width-lg',
	},
	space: {
		'0': 'space-0',
		'1': 'space-1',
		'2': 'space-2',
		'3': 'space-3',
		'4': 'space-4',
		'5': 'space-5',
		'6': 'space-6',
		'7': 'space-7',
		'8': 'space-8',
		'9': 'space-9',
		'10': 'space-10',
		'11': 'space-11',
		'12': 'space-12',
		none: 'space-none',
	},
	// new colour token structure 2025
	color: {
		gamut: coloursWithWhite,
		/**
		 * The tenant brand accent — the "on" colour of a selection control and
		 * the seed a tenant re-brands from.
		 *
		 * Deliberately its own pair rather than a reuse of
		 * `color.foreground.primary`: that leaf is body-text ink shared with
		 * nine unrelated components, so a tenant branding its checked controls
		 * would drag every piece of primary text along with them.
		 *
		 * `onSolid` is the contrast-safe content placed on top of `solid` — the
		 * Switch handle, the Radio dot, the CheckBox tick.
		 */
		brand: {
			solid: 'color-brand-solid',
			onSolid: 'color-brand-on-solid',
			subtle: 'color-brand-subtle',
		},
		surface: {
			page: null,
			hard: null,
			soft: null,
			accent: null,
			success: null,
			info: null,
			danger: null,
			warning: null,
		},
		content: {
			normal: null,
			soft: null,
			inverse: null,
			info: null,
			danger: null,
			success: null,
			warning: null,
		},
		interactive: {
			border: 'color-interactive-border',
			borderMuted: 'color-interactive-border-muted',
			borderDisabled: 'color-interactive-border-disabed',
			surfaceDisabled: 'color-interactive-surface-disabled',
			contentDisabled: 'color-interactive-content-disabled',
			link: 'color-interactive-link',
			onLink: 'color-interactive-on-link',
			linkOnLight: 'color-interactive-link-on-light',
			linkOnDark: 'color-interactive-link-on-dark',
			linkVisited: 'color-interactive-link-visited',
			overlayBg: 'color-interactive-overlay-bg',
			overlayContainer: 'color-interactive-overlay-container',
			placeholder: 'color-interactive-placeholder',
			focusOutline: 'color-interactive-focus-outline',
		},
		foreground: {
			primary: 'color-foreground-primary',
			secondary: 'color-foreground-secondary',
			reverse: 'color-foreground-reverse',
			tertiary: 'color-foreground-tertiary',
			placeholder: 'color-foreground-placeholder',
		},
		background: {
			default: 'color-background-default',
			reverse: 'color-background-reverse',
			inactive: 'color-background-inactive',
			emphasisInactive: 'color-background-emphasis-inactive',
			emphasisLight: 'color-background-emphasis-light',
			modal: 'color-background-modal',
		},
		border: {
			default: 'color-border-default',
			emphasis: 'color-border-emphasis',
			selected: 'color-border-selected',
			strong: 'color-border-strong',
		},
		focus: {
			ring: 'color-focus-ring',
			ringOnLight: 'color-focus-ring-on-light',
			ringOnDark: 'color-focus-ring-on-dark',
		},
		info: {
			text: 'color-info-text',
			foreground: 'color-info-foreground',
			backgroundStrong: 'color-info-background-strong',
			backgroundSubtle: 'color-info-background-subtle',
		},
		success: {
			text: 'color-success-text',
			foreground: 'color-success-foreground',
			backgroundStrong: 'color-success-background-strong',
			backgroundSubtle: 'color-success-background-subtle',
		},
		warning: {
			text: 'color-warning-text',
			foreground: 'color-warning-foreground',
			backgroundStrong: 'color-warning-background-strong',
			backgroundSubtle: 'color-warning-background-subtle',
		},
		alert: {
			text: 'color-alert-text',
			foreground: 'color-alert-foreground',
			backgroundStrong: 'color-alert-background-strong',
			backgroundSubtle: 'color-alert-background-subtle',
		},
		button: {
			primary: {
				solid: {
					default: 'color-button-primary-solid-default',
					hover: 'color-button-primary-solid-hover',
					border: 'color-button-primary-solid-border',
					pressed: 'color-button-primary-solid-pressed',
					text: 'color-button-primary-solid-text',
				},
				outlined: {
					border: 'color-button-primary-outlined-border',
					text: 'color-button-primary-outlined-text',
					label: 'color-button-primary-outlined-label',
					hover: 'color-button-primary-outlined-hover',
					pressed: 'color-button-primary-outlined-pressed',
				},
			},
			critical: {
				solid: {
					default: 'color-button-critical-solid-default',
					hover: 'color-button-critical-solid-hover',
					border: 'color-button-critical-solid-border',
					pressed: 'color-button-critical-solid-pressed',
					text: 'color-button-critical-solid-text',
				},
				outlined: {
					border: 'color-button-critical-outlined-border',
					text: 'color-button-critical-outlined-text',
					hover: 'color-button-critical-outlined-hover',
					pressed: 'color-button-critical-outlined-pressed',
				},
			},
			secondary: {
				border: 'color-button-secondary-border',
				hover: 'color-button-secondary-hover',
				pressed: 'color-button-secondary-pressed',
				text: 'color-button-secondary-text',
			},
			disabled: {
				fill: 'color-button-disabled-fill',
				text: 'color-button-disabled-text',
			},
		},
		link: {
			primary: 'color-link-primary',
			primaryOnLight: 'color-link-primary-on-light',
			primaryOnDark: 'color-link-primary-on-dark',
			secondary: 'color-link-secondary',
			secondaryOnLight: 'color-link-secondary-on-light',
			secondaryOnDark: 'color-link-secondary-on-dark',
			hover: 'color-link-hover',
			hoverOnLight: 'color-link-hover-on-light',
			hoverOnDark: 'color-link-hover-on-dark',
			pressed: 'color-link-pressed',
			pressedOnLight: 'color-link-pressed-on-light',
			pressedOnDark: 'color-link-pressed-on-dark',
			critical: 'color-link-critical',
			criticalHover: 'color-link-critical-hover',
			criticalPressed: 'color-link-critical-pressed',
		},
		illustration: {
			brightSide: 'color-illustration-bright-side',
			darkSide: 'color-illustration-dark-side',
			lightFill: 'color-illustration-light-fill',
			mainFill: 'color-illustration-main-fill',
			outline: 'color-illustration-outline',
			shadow: 'color-illustration-shadow',
			white: 'color-illustration-white',
			yellowDarkSide: 'color-illustration-yellow-dark-side',
			yellowMainFill: 'color-illustration-yellow-main-fill',
		},
	},
	// existing colours for compatability
	/**
	 * @deprecated Use color.* — removed in v5 (DS-2026 major). The legacy
	 * `colours` contract (gamut/foreground/background/intent) is retained,
	 * exported, and fully functional for MFE compatibility until then — do
	 * not add new internal usages (see docs/ds2026-plan/track-c.md).
	 */
	colours: {
		/** @deprecated Use color.gamut.* — removed in v5 (DS-2026 major). */
		gamut: {
			...buildColourGamut(colours),
			white: 'color-gamut-white',
		},
		/** @deprecated Use color.foreground.* — removed in v5 (DS-2026 major). */
		foreground: {
			body: null,
			link: null,
		},
		/** @deprecated Use color.background.* — removed in v5 (DS-2026 major). */
		background: {
			body: null,
			light: null,
			neutral: null,
			neutralDark: null,
		},
		/**
		 * @deprecated Use color.{info,success,warning,alert}.* — removed in v5
		 * (DS-2026 major).
		 */
		intent: {
			primary: {
				background: {
					standard: null,
					mild: null,
					strong: null,
				},
				foreground: null,
				border: null,
			},
			brand: {
				background: {
					standard: null,
					mild: null,
					strong: null,
				},
				foreground: null,
				border: null,
			},
			secondary: {
				background: {
					standard: null,
					mild: null,
					strong: null,
				},
				foreground: null,
				border: null,
			},
			shine: {
				background: {
					standard: null,
					mild: null,
					strong: null,
				},
				foreground: null,
				border: null,
			},
			danger: {
				background: {
					standard: null,
					mild: null,
					strong: null,
				},
				foreground: null,
				border: null,
			},
			warning: {
				background: {
					standard: null,
					mild: null,
					strong: null,
				},
				foreground: null,
				border: null,
			},
			neutral: {
				background: {
					standard: null,
					mild: null,
					strong: null,
				},
				foreground: null,
				border: null,
			},
			success: {
				background: {
					standard: null,
					mild: null,
					strong: null,
				},
				foreground: null,
				border: null,
			},
			information: {
				background: {
					standard: null,
					mild: null,
					strong: null,
				},
				foreground: null,
				border: null,
			},
		},
	},
	elevation: {
		'1': 'elevation-1',
		'2': 'elevation-2',
		'3': 'elevation-3',
		'4': 'elevation-4',
		'5': 'elevation-5',
		z1: 'elevation-z1',
		z2: 'elevation-z2',
		z3: 'elevation-z3',
		z4: 'elevation-z4',
		none: 'elevation-none',
	},
	border: {
		width: {
			'1': 'border-width-1',
			'2': 'border-width-2',
			'3': 'border-width-3',
			none: 'border-width-none',
		},
		colours: {
			light: null,
			gray: null,
			dark: null,
		},
		radius: {
			none: 'border-radius-none',
			min: 'border-radius-min',
			/** @deprecated Use radius.xsmall (identical 4px value) — removed in v5 (DS-2026 major). */
			sm: 'border-radius-sm',
			md: 'border-radius-md',
			lg: 'border-radius-lg',
			xl: 'border-radius-xl',
			/** DS-2026 Extra Large radius (24px) — used for modals. */
			'2xl': 'border-radius-2xl',
			/** @deprecated Use radius.xsmall (identical 4px value) — removed in v5 (DS-2026 major). */
			'1': 'border-radius-1',
			pill: 'border-radius-pill',
			full: 'border-radius-full',
			xsmall: 'border-radius-xsmall',
			small: 'border-radius-small',
			medium: 'border-radius-medium',
			large: 'border-radius-large',
			xlarge: 'border-radius-xlarge',
		},
	},
	typography: {
		size: {
			'1': {
				fontSize: 'typography-size-1-font-size',
				lineHeight: 'typography-size-1-line-height',
			},
			'2': {
				fontSize: 'typography-size-2-font-size',
				lineHeight: 'typography-size-2-line-height',
			},
			'3': {
				fontSize: 'typography-size-3-font-size',
				lineHeight: 'typography-size-3-line-height',
			},
			'4': {
				fontSize: 'typography-size-4-font-size',
				lineHeight: 'typography-size-4-line-height',
			},
			'5': {
				fontSize: 'typography-size-5-font-size',
				lineHeight: 'typography-size-5-line-height',
			},
			'6': {
				fontSize: 'typography-size-6-font-size',
				lineHeight: 'typography-size-6-line-height',
			},
			'7': {
				fontSize: 'typography-size-7-font-size',
				lineHeight: 'typography-size-7-line-height',
			},
			'8': {
				fontSize: 'typography-size-8-font-size',
				lineHeight: 'typography-size-8-line-height',
			},
			'9': {
				fontSize: 'typography-size-9-font-size',
				lineHeight: 'typography-size-9-line-height',
			},
			// Design System 2026 named text styles (opt-in)
			h1: {
				fontSize: 'typography-size-h1-font-size',
				lineHeight: 'typography-size-h1-line-height',
			},
			h2: {
				fontSize: 'typography-size-h2-font-size',
				lineHeight: 'typography-size-h2-line-height',
			},
			h3: {
				fontSize: 'typography-size-h3-font-size',
				lineHeight: 'typography-size-h3-line-height',
			},
			h4: {
				fontSize: 'typography-size-h4-font-size',
				lineHeight: 'typography-size-h4-line-height',
			},
			p1: {
				fontSize: 'typography-size-p1-font-size',
				lineHeight: 'typography-size-p1-line-height',
			},
			p2: {
				fontSize: 'typography-size-p2-font-size',
				lineHeight: 'typography-size-p2-line-height',
			},
			p3: {
				fontSize: 'typography-size-p3-font-size',
				lineHeight: 'typography-size-p3-line-height',
			},
			p4: {
				fontSize: 'typography-size-p4-font-size',
				lineHeight: 'typography-size-p4-line-height',
			},
		},
		// phase out: typography specific colours for backwards compatibility
		/** @deprecated Use color.foreground.* — removed in v5 (DS-2026 major). */
		colour: {
			primary: null,
			brand: null,
			secondary: null,
			shine: null,
			link: null,
			dark: null,
			white: null,
			muted: null,
			neutral: null,
			light: null,
			danger: null,
			warning: null,
			success: null,
			information: null,
		},
		fontFamily: 'font-family',
		fontFamilyMono: 'font-family-mono',
		fontWeight: {
			normal: 'font-weight-normal',
			medium: 'font-weight-medium',
			semiBold: 'font-weight-semi-bold',
			bold: 'font-weight-bold',
		},
	},
	animation: {
		easing: {
			standard: 'animation-easing-standard',
			decelerate: 'animation-easing-decelerate',
			accelerate: 'animation-easing-accelerate',
		},
		/**
		 * How long a transition or animation runs. Press and hover feedback is
		 * `quick`, small swaps are `short`, control state and arrivals are
		 * `medium`, larger surfaces and entrances are `long`.
		 */
		duration: {
			quick: 'animation-duration-quick',
			short: 'animation-duration-short',
			medium: 'animation-duration-medium',
			long: 'animation-duration-long',
		},
	},
	icon: {
		size: {
			small: 'icon-size-sm',
			medium: 'icon-size-md',
			large: 'icon-size-lg',
		},
	},
	opacity: {
		overlayBg: 'opacity-overlay-bg',
	},
};

/**
 * The global Overdrive tokens generated by the vanilla-extract theme contract
 */
export const overdriveTokens = createGlobalThemeContract(
	THEME_CONTRACT,
	(cssVarName, path) =>
		cssVarName === null ? `od-${path.join('-')}` : `od-${cssVarName}`,
);

// phase out: Export overdriveTokens alias as it's in use by the original themes and components
export { overdriveTokens as themeContractVars };

export type ThemeTokens = TokensFromContract<typeof overdriveTokens>;

/** *Reccomend replace usage*: `container` should be impored from `lib/reset/reset.css` */
export const container = style({
	fontFamily: overdriveTokens.typography.fontFamily,
	fontSize: overdriveTokens.typography.size[4].fontSize,
	fontWeight: overdriveTokens.typography.fontWeight.normal,
	lineHeight: overdriveTokens.typography.size[4].lineHeight,
});
