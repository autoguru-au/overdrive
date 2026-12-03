import { describe, expect, it } from 'vitest';

import { tokens as baseTokens } from './base/tokens';
import { tokens as flatRedTokens } from './flat_red/tokens';
import { tokens as neutralTokens } from './neutral/tokens';

/**
 * Pins the motion durations. They are the literals components used before the
 * tokens existed, so moving a component onto a token changes nothing on
 * screen. Update deliberately.
 */
const EXPECTED_DURATION = {
	quick: '100ms',
	short: '150ms',
	medium: '200ms',
	long: '300ms',
};

describe('animation.duration', () => {
	it.each([
		['base', baseTokens],
		['neutral', neutralTokens],
		['flat_red', flatRedTokens],
	])('%s carries the shared durations', (_name, tokens) => {
		expect(tokens.animation.duration).toEqual(EXPECTED_DURATION);
	});
});
