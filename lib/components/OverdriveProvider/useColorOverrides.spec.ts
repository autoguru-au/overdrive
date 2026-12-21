import { renderHook } from '@testing-library/react';
import { colord } from 'colord';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { colourMap } from '../../themes/base/colours';
import { tokens as baseTokens } from '../../themes/base/tokens';
import { tokens as flatRedTokens } from '../../themes/flat_red/tokens';
import {
	getColourLuminance,
	getRGBValues,
	passesAccessibilityContrast,
} from '../../themes/helpers';
import { tokens as neutralTokens } from '../../themes/neutral/tokens';

import {
	makeColorOverrideStyles,
	useColorOverrides,
} from './useColorOverrides';

const BRAND = '#6d39a8'; // Merchant Finder's purple — dark, wants white on it
const BRIGHT = '#e5bc01'; // a bright yellow — wants dark ink on it
const LIGHT_BRAND = '#ffc001'; // AutoGuru yellow — 1.6:1 on white, 9.4:1 on navy
const PALE_SURFACE = baseTokens.color.background.emphasisInactive; // gray200
const DARK_SURFACE = baseTokens.color.background.reverse; // gray900

const vars = (
	overrides?: Parameters<typeof useColorOverrides>[0],
	tokens: Parameters<typeof useColorOverrides>[1] = baseTokens,
) =>
	renderHook(() => useColorOverrides(overrides, tokens)).result
		.current as Record<string, string>;

const luminance = (colour: string) => getColourLuminance(getRGBValues(colour));

const legibleOn = (colour: string, surface: string) =>
	passesAccessibilityContrast({
		colour1: colour,
		colour2: surface,
		level: 'AA',
		textSize: 'SMALL',
	});

const hue = (colour: string) => colord(colour).toHsl().h;

const solid = (result: Record<string, string>, leaf: string) =>
	result[`--od-color-button-primary-solid-${leaf}`];

const lightness = (colour: string) => colord(colour).toHsl().l;

describe('useColorOverrides', () => {
	beforeEach(() => {
		vi.restoreAllMocks();
	});

	it('generates nothing when no overrides are supplied', () => {
		expect(vars()).toEqual({});
	});

	describe('back-compat with the existing five keys', () => {
		it('writes the legacy primary intent vars it always has', () => {
			const result = vars({
				primaryBackground: BRAND,
				primaryForeground: '#ffffff',
				primaryBorder: '#000000',
			});

			expect(
				result['--od-colours-intent-primary-background-standard'],
			).toBe(BRAND);
			expect(result['--od-colours-intent-primary-foreground']).toBe(
				'#ffffff',
			);
			expect(result['--od-colours-intent-primary-border']).toBe(
				'#000000',
			);
			expect(result['--od-typography-colour-primary']).toBe(BRAND);
		});

		it('honours explicitly supplied mild and strong values', () => {
			const result = vars({
				primaryBackground: BRAND,
				primaryBackgroundMild: '#eeeeee',
				primaryBackgroundStrong: '#111111',
			});

			expect(result['--od-colours-intent-primary-background-mild']).toBe(
				'#eeeeee',
			);
			expect(
				result['--od-colours-intent-primary-background-strong'],
			).toBe('#111111');
		});

		it('derives mild lighter and strong darker than the brand, not identical', () => {
			const result = vars({ primaryBackground: BRAND });
			const mild = result['--od-colours-intent-primary-background-mild'];
			const strong =
				result['--od-colours-intent-primary-background-strong'];

			// regression guard: these were derived with identical arguments and
			// both resolved to the same lightened colour, so a branded button's
			// hover and active states were indistinguishable from resting
			expect(mild).not.toBe(strong);
			expect(luminance(mild)).toBeGreaterThan(luminance(BRAND));
			expect(luminance(strong)).toBeLessThan(luminance(BRAND));
		});
	});

	describe('brand accent', () => {
		it('writes the brand pair from the supplied background', () => {
			const result = vars({ primaryBackground: BRAND });
			expect(result['--od-color-brand-solid']).toBe(BRAND);
		});

		it('picks white as on-brand content for a dark brand', () => {
			const result = vars({ primaryBackground: BRAND });
			expect(result['--od-color-brand-on-solid']).toBe(colourMap.white);
		});

		it('derives a paler subtle wash from the supplied background', () => {
			const result = vars({ primaryBackground: BRAND });
			const subtle = result['--od-color-brand-subtle'];

			expect(subtle).toBeDefined();
			expect(luminance(subtle)).toBeGreaterThan(luminance(BRAND));
		});

		it('picks dark ink as on-brand content for a bright brand', () => {
			const result = vars({ primaryBackground: BRIGHT });
			expect(result['--od-color-brand-on-solid']).toBe(
				colourMap.gray['900'],
			);
		});

		it('prefers an explicit primaryForeground over the derived value', () => {
			const result = vars({
				primaryBackground: BRIGHT,
				primaryForeground: '#123456',
			});
			expect(result['--od-color-brand-on-solid']).toBe('#123456');
		});

		it('ignores a primaryForeground that would be illegible on the brand', () => {
			// a tenant pairing a light brand with white button text: taken
			// verbatim this puts a white tick on a light checkbox, which is
			// worse than the fixed dark ink these controls had before they
			// followed the brand at all
			const result = vars({
				primaryBackground: '#ff6d00',
				primaryForeground: '#ffffff',
			});

			expect(result['--od-color-brand-on-solid']).toBe(
				colourMap.gray['900'],
			);
			// the button label still honours what the tenant asked for — that
			// is their stated brand pairing, and it was already the behaviour
			expect(result['--od-colours-intent-primary-foreground']).toBe(
				'#ffffff',
			);
		});

		it('derives the button label too when no primaryForeground is given', () => {
			// otherwise a light brand keeps the theme's white label and the
			// solid button is unreadable, which the prop docs promise against
			const result = vars({ primaryBackground: BRIGHT });

			expect(result['--od-colours-intent-primary-foreground']).toBe(
				colourMap.gray['900'],
			);
			expect(result['--od-color-brand-on-solid']).toBe(
				colourMap.gray['900'],
			);
		});

		it('picks its contrast candidates from the active theme, not the base one', () => {
			// the two candidates are the theme's own page background and body
			// ink, so a theme that changes either gets decisions made against
			// what it actually renders
			const recoloured = {
				...baseTokens,
				color: {
					...baseTokens.color,
					background: {
						...baseTokens.color.background,
						default: '#fff8e1',
					},
					foreground: {
						...baseTokens.color.foreground,
						primary: '#1a0033',
					},
				},
			};

			const result = vars({ primaryBackground: BRIGHT }, recoloured);
			expect(result['--od-color-brand-on-solid']).toBe('#1a0033');
		});
	});

	describe('outlined button', () => {
		it('takes the brand verbatim for border and label', () => {
			const result = vars({ primaryBackground: BRAND });
			expect(result['--od-color-button-primary-outlined-border']).toBe(
				BRAND,
			);
			expect(result['--od-color-button-primary-outlined-text']).toBe(
				BRAND,
			);
		});

		it('derives a hover wash paler than the pressed wash', () => {
			const result = vars({ primaryBackground: BRAND });
			const hover = result['--od-color-button-primary-outlined-hover'];
			const pressed =
				result['--od-color-button-primary-outlined-pressed'];

			expect(luminance(hover)).toBeGreaterThan(luminance(pressed));
			expect(luminance(pressed)).toBeGreaterThan(luminance(BRAND));
		});
	});

	describe('solid primary button', () => {
		it('writes nothing to the solid leaves without a brand', () => {
			const result = vars({ linkColor: BRAND });
			for (const leaf of [
				'default',
				'hover',
				'pressed',
				'border',
				'text',
			])
				expect(solid(result, leaf)).toBeUndefined();
		});

		it("steps AutoGuru's own resting green the way base's ramp does", () => {
			const ramp = baseTokens.color.button.primary.solid;
			const result = vars({ primaryBackground: ramp.default });

			expect(solid(result, 'default')).toBe(ramp.default);
			for (const leaf of ['hover', 'pressed', 'border'] as const) {
				// Lightness and hue match base within rounding. Base also
				// saturates its pressed green; the derivation keeps the
				// brand's own saturation, so the hex is not compared.
				expect(
					Math.abs(
						lightness(solid(result, leaf)) - lightness(ramp[leaf]),
					),
				).toBeLessThan(1);
				expect(
					Math.abs(hue(solid(result, leaf)) - hue(ramp[leaf])),
				).toBeLessThan(4);
			}
		});

		// Parity: on every shipped theme a tenant brand reaches the solid
		// leaves exactly as it reaches the legacy primary intent today.
		const themes = {
			base: baseTokens,
			flat_red: flatRedTokens,
			neutral: neutralTokens,
		};
		const brands = { purple: BRAND, yellow: BRIGHT };

		describe.each(Object.entries(themes))('on %s', (_, tokens) => {
			it.each(Object.entries(brands))(
				'keeps the %s brand the legacy solid path shows',
				(_name, brand) => {
					const result = vars({ primaryBackground: brand }, tokens);

					expect(solid(result, 'default')).toBe(brand);
					expect(solid(result, 'default')).toBe(
						result[
							'--od-colours-intent-primary-background-standard'
						],
					);
					expect(solid(result, 'text')).toBe(
						result['--od-colours-intent-primary-foreground'],
					);

					// The states deepen from the brand, not from base green:
					// same hue, pressed further from the fill than hover.
					for (const leaf of ['hover', 'pressed', 'border']) {
						expect(
							Math.abs(hue(solid(result, leaf)) - hue(brand)),
						).toBeLessThan(2);
						expect(luminance(solid(result, leaf))).toBeLessThan(
							luminance(brand),
						);
					}
					expect(luminance(solid(result, 'pressed'))).toBeLessThan(
						luminance(solid(result, 'hover')),
					);
				},
			);
		});

		// The label sits on every state, not only the resting fill, so each
		// one has to keep it at 4.5:1. A bright brand under dark ink is the
		// case a fixed step got wrong: deepening it sinks the fill into the
		// label.
		const guardBrands = {
			purple: BRAND,
			yellow: BRIGHT,
			orange: '#f47920',
			teal: '#008c95',
			navy: '#0b2545',
		};

		describe.each(Object.entries(themes))('on %s', (_, tokens) => {
			it.each(Object.entries(guardBrands))(
				'keeps the label at 4.5:1 on the %s brand when hovered and pressed',
				(_name, brand) => {
					const result = vars({ primaryBackground: brand }, tokens);
					const label = solid(result, 'text');

					for (const leaf of ['hover', 'pressed'])
						expect(
							legibleOn(label, solid(result, leaf)),
							`${leaf} ${solid(result, leaf)} under ${label}`,
						).toBe(true);
				},
			);

			// `appearance="outlined"` puts its label on the page at rest
			// and on a tint of the brand when hovered and pressed. A bright
			// brand taken verbatim read at 1.6–1.8:1 on all three.
			it.each(Object.entries(guardBrands))(
				'keeps the outlined label at 4.5:1 on the %s brand at rest, hovered and pressed',
				(_name, brand) => {
					const result = vars({ primaryBackground: brand }, tokens);
					const label =
						result['--od-color-button-primary-outlined-label'];
					const surfaces = {
						page: tokens.color.background.default,
						hover: result[
							'--od-color-button-primary-outlined-hover'
						],
						pressed:
							result[
								'--od-color-button-primary-outlined-pressed'
							],
					};

					for (const [state, surface] of Object.entries(surfaces))
						expect(
							legibleOn(label, surface),
							`${state} ${surface} under ${label}`,
						).toBe(true);
				},
			);

			// Without a brand the theme's own tokens are what renders, and
			// base's green800 label once fell to 4.09:1 on its pressed tint.
			it.each([
				['primary solid', tokens.color.button.primary.solid],
				['critical solid', tokens.color.button.critical.solid],
			] as const)(
				'keeps the %s label at 4.5:1 in every state',
				(_, leaves) => {
					for (const state of [
						'default',
						'hover',
						'pressed',
					] as const)
						expect(
							legibleOn(leaves.text, leaves[state]),
							`${state} ${leaves[state]} under ${leaves.text}`,
						).toBe(true);
				},
			);

			it.each([
				[
					'primary outlined',
					tokens.color.button.primary.outlined.label,
					tokens.color.button.primary.outlined,
				],
				[
					'critical outlined',
					tokens.color.button.critical.outlined.text,
					tokens.color.button.critical.outlined,
				],
				[
					'secondary',
					tokens.color.button.secondary.text,
					tokens.color.button.secondary,
				],
			] as const)(
				'keeps the %s label at 4.5:1 at rest, hovered and pressed',
				(_, label, fills) => {
					const surfaces = {
						page: tokens.color.background.default,
						hover: fills.hover,
						pressed: fills.pressed,
					};
					for (const [state, surface] of Object.entries(surfaces))
						expect(
							legibleOn(label, surface),
							`${state} ${surface} under ${label}`,
						).toBe(true);
				},
			);
		});

		it('keeps an explicit primaryForeground as the label, as the legacy path does', () => {
			const result = vars({
				primaryBackground: BRIGHT,
				primaryForeground: '#123456',
			});
			expect(solid(result, 'text')).toBe('#123456');
		});
	});

	describe('links and focus rings', () => {
		it('leaves them alone when only a brand background is supplied', () => {
			const result = vars({ primaryBackground: BRAND });
			expect(result['--od-colours-foreground-link']).toBeUndefined();
			expect(result['--od-typography-colour-link']).toBeUndefined();
			expect(
				result['--od-color-interactive-link-on-dark'],
			).toBeUndefined();
		});

		it('brands them only when linkColor is passed explicitly', () => {
			const result = vars({
				primaryBackground: BRAND,
				linkColor: BRAND,
			});
			expect(result['--od-colours-foreground-link']).toBe(BRAND);
			expect(result['--od-typography-colour-link']).toBe(BRAND);
		});

		// One inline var serves every surface, so a brand legible on a white
		// page can still be invisible on a gray-900 header, and vice versa.
		describe('deriving one colour per surface', () => {
			it('darkens a light brand until it clears AA on the palest card', () => {
				const link = vars({ linkColor: LIGHT_BRAND })[
					'--od-colours-foreground-link'
				];

				expect(link).not.toBe(LIGHT_BRAND);
				expect(legibleOn(link, PALE_SURFACE)).toBe(true);
				expect(hue(link)).toBeCloseTo(hue(LIGHT_BRAND), 0);
			});

			it('leaves a light brand untouched for dark surfaces', () => {
				expect(
					vars({ linkColor: LIGHT_BRAND })[
						'--od-color-interactive-link-on-dark'
					],
				).toBe(LIGHT_BRAND);
			});

			it('lightens a dark brand until it clears AA on a dark surface', () => {
				const link = vars({ linkColor: BRAND })[
					'--od-color-interactive-link-on-dark'
				];

				expect(link).not.toBe(BRAND);
				expect(legibleOn(link, DARK_SURFACE)).toBe(true);
				expect(hue(link)).toBeCloseTo(hue(BRAND), 0);
			});

			it('leaves a dark brand untouched on pale surfaces', () => {
				expect(
					vars({ linkColor: BRAND })['--od-colours-foreground-link'],
				).toBe(BRAND);
			});

			// The notations `isValidColor` accepts and the old parser did not.
			// Each used to measure as black: it cleared AA on sight, so the raw
			// brand shipped unshaded and the feature no-opped without a word.
			it.each([
				['hsl()', 'hsl(45, 100%, 50%)'],
				['a named colour', 'gold'],
				['8-digit hex', '#ffc001aa'],
			])(
				'shades a brand supplied as %s, rather than passing it through',
				(_label, supplied) => {
					const link = vars({ linkColor: supplied })[
						'--od-colours-foreground-link'
					];

					expect(link).toBeDefined();
					expect(link).not.toBe(supplied);
					expect(legibleOn(link, PALE_SURFACE)).toBe(true);
				},
			);

			// Each derived value has to clear AA on the *hardest* surface its
			// bucket covers, not merely on the one it was pointed at — otherwise
			// `backgroundColor="gray300"` gets a colour tuned for gray200.
			it('clears AA on every surface its bucket claims, not just one', () => {
				const result = vars({ linkColor: LIGHT_BRAND });
				const onLight = result['--od-colours-foreground-link'];
				const onDark = result['--od-color-interactive-link-on-dark'];

				// worst case of each list: the darkest pale, the lightest dark
				for (const surface of ['#ffffff', '#eef0f2', '#d4d9dd'])
					expect(legibleOn(onLight, surface)).toBe(true);

				for (const surface of ['#212338', '#34384c', '#484c5f'])
					expect(legibleOn(onDark, surface)).toBe(true);
			});

			// The loop used to accumulate `intensity += 0.01` and stop at 0.59,
			// so the last step the cap advertised was never tried.
			it('spends every step the cap advertises before giving up', () => {
				// clears AA on gray300 only at step 60 of 60 — under the old
				// float loop this fell through and lost its brand entirely
				const EDGE = '#fff0f0';

				const link = vars({ linkColor: EDGE })[
					'--od-colours-foreground-link'
				];

				expect(link).toBeDefined();
				expect(legibleOn(link, '#d4d9dd')).toBe(true);
			});

			it('refuses to guess about a colour it cannot measure, and warns', () => {
				const warn = vi
					.spyOn(console, 'warn')
					.mockImplementation(() => {});

				// `isValidColor` accepts this — the DOM does — but no contrast
				// decision about it can be measured.
				const result = vars({ linkColor: 'currentColor' });

				expect(result['--od-colours-foreground-link']).toBeUndefined();
				expect(
					result['--od-color-interactive-link-on-dark'],
				).toBeUndefined();
				expect(warn).toHaveBeenCalledWith(
					expect.stringContaining('not a colour this can measure'),
				);
			});

			it('keeps the theme default on the side a hue cannot reach, and warns', () => {
				const warn = vi
					.spyOn(console, 'warn')
					.mockImplementation(() => {});
				// a pale pastel: no amount of darkening short of abandoning the
				// hue clears 4.5:1 on a gray-200 card, but it is already legible
				// on gray-900 — so only the light side falls back
				const PASTEL = '#affff5';

				const result = vars({ linkColor: PASTEL });

				expect(result['--od-colours-foreground-link']).toBeUndefined();
				expect(result['--od-typography-colour-link']).toBeUndefined();
				expect(result['--od-color-interactive-link-on-dark']).toBe(
					PASTEL,
				);
				expect(warn).toHaveBeenCalledWith(
					expect.stringContaining('without losing the brand'),
				);
			});
		});

		describe('the accessible focus ring', () => {
			const RING_ON_LIGHT = '--od-color-focus-ring-on-light';
			const RING_ON_DARK = '--od-color-focus-ring-on-dark';

			it('leaves the ring pair to the theme when linkColor is not passed', () => {
				const result = vars({ primaryBackground: BRAND });

				expect(result[RING_ON_LIGHT]).toBeUndefined();
				expect(result[RING_ON_DARK]).toBeUndefined();
			});

			it('brands the ring pair with the derived link pair', () => {
				const result = vars({ linkColor: LIGHT_BRAND });

				expect(result[RING_ON_LIGHT]).toBe(
					result['--od-color-interactive-link-on-light'],
				);
				expect(result[RING_ON_DARK]).toBe(
					result['--od-color-interactive-link-on-dark'],
				);
			});

			it('keeps the theme ring on the side a brand cannot reach', () => {
				vi.spyOn(console, 'warn').mockImplementation(() => {});
				const PASTEL = '#aefff4';

				const result = vars({ linkColor: PASTEL });

				expect(result[RING_ON_LIGHT]).toBeUndefined();
				expect(result[RING_ON_DARK]).toBe(PASTEL);
			});
		});
	});

	describe('invalid values', () => {
		it('warns, drops the key, and does not mutate the caller object', () => {
			const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
			const supplied = {
				primaryBackground: 'not-a-colour',
				primaryForeground: '#ffffff',
			};

			const result = vars(supplied);

			expect(warn).toHaveBeenCalledWith(
				expect.stringContaining('primaryBackground'),
			);
			expect(result['--od-color-brand-solid']).toBeUndefined();
			// the hook used to `delete` off the prop object itself, which
			// mutates state an MFE may be holding in a GraphQL cache
			expect(supplied.primaryBackground).toBe('not-a-colour');
		});
	});

	describe('contrast warning', () => {
		it('warns when the brand is too light to read on the page background', () => {
			const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
			// a colour not warned about elsewhere in this file, since the
			// warning is deduplicated for the life of the module
			vars({ primaryBackground: '#ffd54a' });
			expect(warn).toHaveBeenCalledWith(
				expect.stringContaining('does not meet WCAG AA'),
			);
		});

		it('stays quiet for a brand with enough contrast', () => {
			const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
			vars({ primaryBackground: BRAND });
			expect(warn).not.toHaveBeenCalled();
		});

		it('warns only once for a repeated colour, since the provider re-renders freely', () => {
			const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
			vars({ primaryBackground: '#ffe08a' });
			vars({ primaryBackground: '#ffe08a' });
			vars({ primaryBackground: '#ffe08a' });
			expect(warn).toHaveBeenCalledTimes(1);
		});
	});

	describe('server rendering', () => {
		it('keeps overrides when the DOM colour check is unavailable', () => {
			// `isValidColor` uses `Option`, a DOM global. Failing closed on the
			// server stripped every override, so a branded page shipped no
			// inline vars and only picked up the brand on hydration.
			const original = globalThis.Option;
			// @ts-expect-error simulating a non-DOM environment
			delete globalThis.Option;
			try {
				const result = vars({ primaryBackground: BRAND });
				expect(result['--od-color-brand-solid']).toBe(BRAND);
			} finally {
				globalThis.Option = original;
			}
		});
	});
});

describe('makeColorOverrideStyles', () => {
	it.each([
		['no overrides', undefined],
		['a dark brand', { primaryBackground: BRAND }],
		['a light brand', { primaryBackground: LIGHT_BRAND }],
		['a bright brand', { primaryBackground: BRIGHT, linkColor: BRIGHT }],
		[
			'every key',
			{
				primaryBackground: BRAND,
				primaryBackgroundMild: '#eeeeee',
				primaryBackgroundStrong: '#111111',
				primaryBorder: '#000000',
				primaryForeground: '#ffffff',
				linkColor: '#0d54e5',
			},
		],
	])('returns what useColorOverrides does for %s', (_, overrides) => {
		vi.spyOn(console, 'warn').mockImplementation(() => {});
		expect(makeColorOverrideStyles(overrides)).toStrictEqual(
			vars(overrides, baseTokens),
		);
		expect(makeColorOverrideStyles(overrides, flatRedTokens)).toStrictEqual(
			vars(overrides, flatRedTokens),
		);
	});
});
