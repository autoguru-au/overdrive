import deepmerge from 'deepmerge';

import type { ColourMap } from '../';
import { tokens as baseTokens } from '../base/tokens';
import { buildColourGamut } from '../makeTheme';
import type { ThemeTokens } from '../theme.css';

const colours = {
	gray: {
		900: '#212338',
		800: '#34384c',
		700: '#484c5f',
		600: '#5c6172',
		500: '#6c7283',
		400: '#8f95a1',
		300: '#d4d9dd',
		200: '#eef0f2',
		100: '#fafbfc',
	},
	green: {
		900: '#00574c',
		800: '#18856f',
		700: '#03af83',
		600: '#01c68c',
		500: '#00dda5',
		400: '#36e5aa',
		300: '#71edc2',
		200: '#e3f8f0',
		100: '#f2fdf9',
	},
	blue: {
		900: '#0d47a1',
		800: '#0d4bb7',
		700: '#0d50ce',
		600: '#0d54e5',
		500: '#0d59fc',
		400: '#4a86ff',
		300: '#81afff',
		200: '#bad4ff',
		100: '#f3f8ff',
	},
	yellow: {
		900: '#f38e29',
		800: '#f69a1f',
		700: '#f9a715',
		600: '#fcb30b',
		500: '#ffc001',
		400: '#ffcf3d',
		300: '#ffde79',
		200: '#ffedb5',
		100: '#fffcf2',
	},
	red: {
		900: '#780502',
		800: '#96110e',
		700: '#b51e1a',
		600: '#d42b26',
		500: '#e12e28',
		400: '#e85f5b',
		300: '#ef918e',
		200: '#ffd4d4',
		100: '#fdf4f4',
	},
} satisfies ColourMap;

const white = '#fff';
const secondaryForeground = colours.gray['700'];

export const tokens = deepmerge(baseTokens, {
	mode: 'light',
	body: {
		backgroundColour: white,
		colour: colours.gray['900'],
	},
	contentWidth: {
		small: '592px',
		large: '1344px',
		medium: '940px',
	},
	// `space` intentionally omitted: inherited from baseTokens via deepmerge
	// so the DS-2026 spacing scale lives in one place and can't drift.
	//
	// The only DS-2026 `color` tokens this theme overrides. Everything else in
	// that contract is inherited from base. The ring has to be overridden
	// because `focusOutlineStyle`, without the accessible ring, falls back to
	// `colours.foreground.link`, which this theme moves to blue — leaving a
	// `color.focus.ring` consumer ringing base green next to a blue one. The
	// per-surface link pair has to follow for the same reason: a dark-surface
	// Box repoints links at `linkOnDark`, which would otherwise inherit base
	// green beside this theme's blue links. `color.link` follows for the third
	// time: DS-2026 linked text reads it, and would otherwise render base green
	// beside everything else this theme paints blue.
	color: {
		focus: {
			ring: colours.blue['500'],
			ringOnLight: colours.blue['500'], // #0d59fc — 3.83:1 on gray300
			ringOnDark: colours.blue['300'], // #81afff — 3.84:1 on gray700, 6.98:1 on gray900
		},
		interactive: {
			linkOnLight: colours.blue['500'],
			linkOnDark: colours.blue['500'],
		},
		// Only the brand-derived leaves. This theme's gray and red ramps are
		// identical to base, so `secondary` and the `critical*` trio already
		// resolve correctly through inheritance.
		link: {
			primary: colours.blue['500'],
			primaryOnLight: colours.blue['500'], // #0d59fc — 5.45:1 on white
			primaryOnDark: colours.blue['300'], // #81afff — 6.98:1 on gray900
			hover: colours.blue['700'], // #0d50ce — 6.87:1 on white
			hoverOnLight: colours.blue['700'],
			hoverOnDark: colours.blue['400'], // #4a86ff — 4.51:1 on gray900
			pressed: colours.blue['900'], // #0d47a1 — 8.63:1 on white
			pressedOnLight: colours.blue['900'],
			pressedOnDark: colours.blue['300'], // #81afff — 6.98:1 on gray900
		},
	},
	colours: {
		gamut: {
			...buildColourGamut(colours),
			white,
		},
		foreground: {
			body: colours.gray['900'],
			link: colours.blue['500'],
		},
		background: {
			body: white,
			light: colours.gray['200'],
			neutral: colours.gray['400'],
			neutralDark: colours.gray['800'],
		},
		intent: {
			primary: {
				background: {
					standard: colours.gray['900'],
					mild: colours.gray['300'],
					strong: colours.gray['900'],
				},
				foreground: white,
				border: colours.gray['900'],
			},
			brand: {
				background: {
					standard: colours.green['700'],
					mild: colours.green['200'],
					strong: colours.green['900'],
				},
				foreground: white,
				border: colours.gray['900'],
			},
			secondary: {
				background: {
					standard: white,
					mild: white,
					strong: colours.gray['200'],
				},
				foreground: secondaryForeground,
				border: colours.gray['300'],
			},
			shine: {
				background: {
					standard: colours.gray['200'],
					mild: colours.gray['100'],
					strong: colours.gray['300'],
				},
				foreground: colours.yellow['500'],
				border: colours.gray['300'],
			},
			danger: {
				background: {
					standard: colours.red['600'],
					mild: colours.red['100'],
					strong: colours.red['800'],
				},
				foreground: white,
				border: colours.red['800'],
			},
			warning: {
				background: {
					standard: colours.yellow['800'],
					mild: colours.yellow['100'],
					strong: colours.yellow['900'],
				},
				foreground: white,
				border: colours.yellow['900'],
			},
			neutral: {
				background: {
					standard: colours.gray['700'],
					mild: colours.gray['200'],
					strong: colours.gray['900'],
				},
				foreground: white,
				border: colours.gray['900'],
			},
			success: {
				background: {
					standard: colours.green['700'],
					mild: colours.green['200'],
					strong: colours.green['900'],
				},
				foreground: white,
				border: colours.green['900'],
			},
			information: {
				background: {
					standard: colours.blue['800'],
					mild: colours.blue['200'],
					strong: colours.blue['900'],
				},
				foreground: white,
				border: colours.blue['900'],
			},
		},
	},
	elevation: {
		none: 'none',
		'1': '0 1px 5px 0 rgba(0, 0, 0, 0.03), 0 2px 2px 0 rgba(0, 0, 0, 0.03), 0 3px 1px -2px rgba(0, 0, 0, 0.05)',
		'2': '0 1px 10px 0 rgba(0, 0, 0, 0.03),  0 4px 5px 0 rgba(0, 0, 0, 0.03),  0 2px 4px -1px rgba(0, 0, 0, 0.05)',
		'3': '0 3px 14px 2px rgba(0, 0, 0, 0.03),  0 8px 10px 1px rgba(0, 0, 0, 0.03),  0 5px 5px -3px rgba(0, 0, 0, 0.05)',
		'4': '0 6px 30px 5px rgba(0, 0, 0, 0.03), 0 16px 24px 2px rgba(0, 0, 0, 0.03), 0 8px 10px -5px rgba(0, 0, 0, 0.05)',
		'5': '0 9px 46px 8px rgba(0, 0, 0, 0.03), 0 24px 38px 3px rgba(0, 0, 0, 0.03), 0 11px 15px -7px rgba(0, 0, 0, 0.05)',
	},
	border: {
		width: {
			none: '0',
			'1': '1px',
			'2': '2px',
			'3': '4px',
		},
		colours: {
			light: colours.gray['200'],
			gray: colours.gray['300'],
			dark: colours.gray['900'],
		},
		radius: {
			none: 'none',
			min: '2px',
			sm: '4px',
			md: '8px',
			lg: '12px',
			xl: '16px',
			'2xl': '24px',
			'1': '4px',
			pill: `${1e9}px`,
			full: '50%',
		},
	},
	typography: {
		colour: {
			primary: colours.gray['800'],
			brand: colours.green['600'],
			secondary: colours.gray['600'],
			shine: colours.yellow['500'],
			link: colours.blue['500'],
			dark: colours.gray['900'],
			white,
			muted: colours.gray['400'],
			neutral: colours.gray['700'],
			light: colours.gray['600'],
			danger: colours.red['600'],
			warning: colours.yellow['800'],
			success: colours.green['600'],
			information: colours.blue['500'],
		},
	},
	animation: {
		easing: {
			standard: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
			decelerate: 'cubic-bezier(0.0, 0.0, 0.2, 1)',
			accelerate: 'cubic-bezier(0.4, 0.0, 1, 1)',
		},
		duration: {
			quick: '100ms',
			short: '150ms',
			medium: '200ms',
			long: '300ms',
		},
	},
	icon: {
		size: {
			small: '16px',
			medium: '20px',
			large: '32px',
		},
	},
}) satisfies ThemeTokens;
