import { mapValues } from 'es-toolkit';

import { overdriveTokens as tokens } from '../themes/theme.css';

import {
	darkSurfaceFocusRingVars,
	lightSurfaceFocusRingVars,
} from './focusRing.css';

/**
 * A tenant brand reaches the app as one inline CSS var on the provider, so a
 * single link colour has to serve both a white page and a gray-900 header —
 * and no value clears 4.5:1 on both. `useColorOverrides` derives two from the
 * same hue and writes them to `linkOnLight` / `linkOnDark`; a painted surface
 * then points the vars links actually read at whichever of the two suits it.
 *
 * Both directions are declared, not just the dark one: a pale card nested
 * inside a dark header has to reset, or it inherits the header's link colour.
 */
const linkVarsPointingAt = (
	link: string,
	onLink: string,
	linkedText: string,
	linkedTextSecondary: string,
	linkedTextHover: string,
	linkedTextPressed: string,
) => ({
	// eslint-disable-next-line no-restricted-syntax -- RETAINED: these are the vars today's links, and `focusOutline` without the accessible ring, actually read; a surface has to redeclare them until C-final deletes the legacy contract (docs/ds2026-plan/track-c.md §1.9).
	[tokens.colours.foreground.link]: link,
	// eslint-disable-next-line no-restricted-syntax -- RETAINED: same as above; read by TextLink and the `colour="link"` sprinkle.
	[tokens.typography.colour.link]: link,
	[tokens.color.interactive.link]: link,
	// Anything drawn ON a link-coloured fill — TextLink `muted`'s hover, which
	// floods the line with the link colour. The link is shaded away from its
	// surface, so on a pale surface it is dark and wants pale content, and on a
	// dark surface it is light and wants dark content.
	[tokens.color.interactive.onLink]: onLink,
	// DS-2026 linked text reads its own family, which the four vars above do
	// not cover. Without this a `TextLink` on a gray900 fill keeps the light
	// green — `color.link.primary` is 3.39:1 there, where the legacy token it
	// replaced was surface-corrected and cleared AA.
	[tokens.color.link.primary]: linkedText,
	// `secondary` is body ink rather than a brand colour, and body ink flips
	// with the surface: gray900 is the label on a pale page and the fill on a
	// dark one, where it measures 1:1 and the link disappears.
	[tokens.color.link.secondary]: linkedTextSecondary,
	// The states have to follow the surface for the same reason the resting
	// colour does. A state gains contrast by moving away from what it sits on,
	// and "away" is darker on a pale page and lighter on a dark one — so a
	// single pair of values cannot serve both. Left unrepointed, the ramp that
	// reads correctly on gray900 runs the wrong way on white: hover and pressed
	// both land under 4.5:1 in every theme.
	[tokens.color.link.hover]: linkedTextHover,
	[tokens.color.link.pressed]: linkedTextPressed,
});

export const darkSurfaceLinkVars = {
	...linkVarsPointingAt(
		tokens.color.interactive.linkOnDark,
		tokens.color.foreground.primary,
		tokens.color.link.primaryOnDark,
		tokens.color.link.secondaryOnDark,
		tokens.color.link.hoverOnDark,
		tokens.color.link.pressedOnDark,
	),
	...darkSurfaceFocusRingVars,
};

export const lightSurfaceLinkVars = {
	...linkVarsPointingAt(
		tokens.color.interactive.linkOnLight,
		tokens.color.foreground.reverse,
		tokens.color.link.primaryOnLight,
		tokens.color.link.secondaryOnLight,
		tokens.color.link.hoverOnLight,
		tokens.color.link.pressedOnLight,
	),
	...lightSurfaceFocusRingVars,
};

/**
 * The surfaces each derived link colour is guaranteed on.
 *
 * Membership is by luminance against the black/white poles — the same test
 * `deriveLinkForSurface` uses to choose a shading direction — and each list is
 * bounded by what one colour can actually serve. `useColorOverrides` tunes
 * `linkOnLight` against the *darkest* member of the light list and `linkOnDark`
 * against the *lightest* member of the dark list, so every surface named here
 * clears 4.5:1, not just the one the derivation happened to be pointed at.
 *
 * The mid greys (gray400–gray600) are in neither list on purpose. A link tuned
 * to clear AA on gray400 has to go almost black, and one tuned for gray500 has
 * to go almost white — either abandons the brand. They declare nothing and
 * inherit, as do tinted fills (danger, info, a tenant brand), where no derived
 * value is tuned for the hue and claiming one would be a guess.
 */
export const lightSurfaceValues = [
	'white',
	'gray100',
	'gray200',
	'gray300',
	'page', // color.surface.page — white
	'default', // color.background.default — white
	'inactive', // color.background.inactive — gray300
	'emphasisInactive', // color.background.emphasisInactive — gray200
	'emphasisLight', // color.background.emphasisLight — gray100
] as const;

export const darkSurfaceValues = [
	'gray700',
	'gray800',
	'gray900',
	'black900', // deprecated alias of gray900
	'hard', // color.surface.hard — gray900
	'soft', // color.surface.soft — gray700
	'reverse', // color.background.reverse — gray900
] as const;

const dark = new Set<string>(darkSurfaceValues);
const light = new Set<string>(lightSurfaceValues);

/**
 * A link's legibility is decided by the nearest painted ancestor, not by the
 * page. Every background value we can classify therefore carries the link vars
 * suited to its own fill, so `<Box backgroundColor="gray900">` gets the
 * dark-surface link colour with no opt-in and no class to remember.
 */
export const withSurfaceLinkVars = (values: Record<string, string>) =>
	mapValues(values, (backgroundColor, name) => {
		if (dark.has(name))
			return { backgroundColor, vars: darkSurfaceLinkVars };
		if (light.has(name))
			return { backgroundColor, vars: lightSurfaceLinkVars };
		return { backgroundColor };
	});

/**
 * The deprecated `backgroundColour` sprinkle keeps its links as they were, but
 * its fills still need the ring that suits them once a provider opts into the
 * accessible focus ring. Without the opt-in these vars resolve to nothing.
 */
export const withSurfaceFocusRingVars = (values: Record<string, string>) =>
	mapValues(values, (backgroundColor, name) => {
		if (dark.has(name))
			return { backgroundColor, vars: darkSurfaceFocusRingVars };
		if (light.has(name))
			return { backgroundColor, vars: lightSurfaceFocusRingVars };
		return { backgroundColor };
	});
