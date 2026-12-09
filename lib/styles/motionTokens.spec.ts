import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

const LIB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Every style source in the library, as written. */
const sources = Object.fromEntries(
	readdirSync(LIB, { recursive: true, encoding: 'utf8' })
		.filter((file) => file.endsWith('.css.ts'))
		.map((file) => [file, readFileSync(path.join(LIB, file), 'utf8')]),
);

/**
 * A duration that one of the `animation.duration` tokens holds (100, 150, 200
 * or 300 ms), written as a literal.
 */
const TOKEN_DURATION = /(?<![\w.$-])(0?\.(1|15|2|3)0*s|(100|150|200|300)ms)\b/;

describe('motion tokens', () => {
	it('every component reads a token duration from the theme', () => {
		const literals = Object.entries(sources).flatMap(([path, source]) =>
			source
				.split('\n')
				.map((line, index) => ({
					line: line.trim(),
					number: index + 1,
				}))
				.filter(
					({ line }) =>
						!/^(\/\/|\/?\*)/.test(line) &&
						TOKEN_DURATION.test(line),
				)
				.map(({ line, number }) => `${path}:${number} ${line}`),
		);
		expect(literals).toEqual([]);
	});
});
