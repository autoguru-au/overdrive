import deepmerge from 'deepmerge';

import type { ColourMap } from '../';
import { tokens as baseTokens } from '../base/tokens';
import { buildColourGamut } from '../makeTheme';
import type { ThemeTokens } from '../theme.css';

const colours = {
	gray: {
		900: '#263238',
		800: '#37474F',
		700: '#455A64',
		600: '#607D8B',
		500: '#78909C',
		400: '#90A4AE',
		300: '#B0BEC5',
		200: '#CFD8DC',
		100: '#ECEFF1',
	},
	green: {
		900: '#007800',
		800: '#009b00',
		700: '#00af00',
		600: '#00c400',
		500: '#00d500',
		400: '#52dc42',
		300: '#7ce36a',
		200: '#a6ec98',
		100: '#cbf4c1',
	},
	blue: {
		900: '#1a259c',
		800: '#3530aa',
		700: '#4336b2',
		600: '#523ebb',
		500: '#5c43c2',
		400: '#765ecb',
		300: '#8f7ad5',
		200: '#b0a1e0',
		100: '#cfc6ec',
	},
	yellow: {
		900: '#cb5300',
		800: '#d56b00',
		700: '#db7903',
		600: '#e18807',
		500: '#e5930b',
		400: '#e8a229',
		300: '#ebb24e',
		200: '#f0c880',
		100: '#f6ddb2',
	},
	red: {
		900: '#d50000',
		800: '#ED0C06',
		700: '#fb1e0d',
		600: '#ff2813',
		500: '#ff3018',
		400: '#ff5a3c',
		300: '#ff7d5f',
		200: '#ffa48d',
		100: '#ffc8ba',
	},
} satisfies ColourMap;

const white = '#ffffff';

const flatElevation = '0 0 0 0 rgba(0, 0, 0, 0.0)';

export const tokens = deepmerge(baseTokens, {
	// The only DS-2026 `color` tokens this theme overrides — see the same note
	// in `neutral`. This theme redefines its own green ramp, so `green.600`
	// here is `#00c400` rather than base's `#01c68c`; without these, a
	// `color.focus.ring` consumer would ring base green beside every other
	// component's flat-red green, and a dark-surface Box would swap this
	// theme's link green for base green via the inherited `linkOnDark`.
	color: {
		focus: {
			ring: colours.green['600'],
			ringOnLight: colours.gray['900'], // #263238 — 6.90:1 on gray300
			ringOnDark: colours.green['600'], // #00c400 — 3.07:1 on gray700, 5.57:1 on gray900
		},
		interactive: {
			linkOnLight: colours.green['600'],
			linkOnDark: colours.green['600'],
		},
		// DS-2026 linked text reads `color.link`. Unlike `neutral`, this theme
		// redefines every ramp it uses, so the whole set is overridden — an
		// inherited `secondary` would be base's gray900 `#212338` rather than
		// this theme's `#263238`, and the `critical*` trio would be base's reds
		// rather than the flat-red ones.
		link: {
			primary: colours.green['900'], // #007800 — 5.70:1 on white
			// This theme's brand green is a vivid #00c400, which is 2.36:1 on
			// white — it can carry a fill but not text. The light surface gets
			// the darkest green the palette holds; the dark surface keeps the
			// brand value, which is already legible there.
			primaryOnLight: colours.green['900'],
			primaryOnDark: colours.green['600'], // #00c400 — 6.53:1 on gray900
			secondary: colours.gray['900'], // #263238
			secondaryOnLight: colours.gray['900'], // #263238 — 13.16:1 on white
			secondaryOnDark: white, // #ffffff — 13.16:1 on gray900
			// Both states step lighter, the direction base's ramp takes on a
			// dark surface. This theme cannot take the other one: `primary`
			// already holds green900, the darkest green in the ramp, so there
			// is nothing below it for a light-surface state to move to. Both
			// therefore sit under AA on white (2.94:1 and 1.80:1) — the same
			// trade base makes on hover, made twice, because this brand green
			// is vivid enough that green900 is the only rung above the line
			// there at all. Raising them takes a darker green from design, not
			// a shaded hex invented here.
			//
			// The dark surface has room, and keeps values that clear AA on it.
			hover: colours.green['700'], // #00af00 — 2.94:1 on white
			hoverOnLight: colours.green['700'],
			hoverOnDark: colours.green['500'], // #00d500 — 6.59:1 on gray900
			pressed: colours.green['400'], // #52dc42 — 1.80:1 on white
			pressedOnLight: colours.green['400'],
			pressedOnDark: colours.green['400'], // #52dc42 — 7.32:1 on gray900
			critical: colours.red['900'], // #d50000 — 5.48:1 on white; red700 was 3.97:1
			criticalHover: colours.red['500'],
			criticalPressed: colours.red['300'],
		},
	},
	colours: {
		gamut: {
			...buildColourGamut(colours),
		},
		foreground: {
			link: colours.green['600'],
		},
		intent: {
			primary: {
				background: {
					standard: colours.red['600'],
					mild: colours.red['100'],
					strong: colours.red['900'],
				},
				border: colours.red['900'],
			},
			brand: {
				background: {
					standard: colours.red['600'],
					mild: colours.red['100'],
					strong: colours.red['900'],
				},
				border: colours.red['900'],
			},
			secondary: {
				background: {
					strong: colours.gray['100'],
				},
				foreground: colours.blue['800'],
				border: colours.blue['300'],
			},
		},
	},
	elevation: {
		'1': flatElevation,
		'2': flatElevation,
		'3': flatElevation,
		'4': flatElevation,
		'5': flatElevation,
		z1: flatElevation,
		z2: flatElevation,
		z3: flatElevation,
		z4: flatElevation,
	},
	border: {
		radius: {
			min: 'none',
			sm: 'none',
			md: 'none',
			'1': 'none',
			xsmall: 'none',
			small: 'none',
		},
	},
	typography: {
		colour: {
			primary: colours.red['600'],
		},
	},
}) satisfies ThemeTokens;
