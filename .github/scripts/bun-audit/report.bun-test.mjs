import { describe, expect, test } from 'bun:test';

import { findNew, parseAudit, renderReport } from './report.mjs';

const advisory = (id, severity, title = `Problem ${id}`) => ({
	id,
	url: `https://github.com/advisories/GHSA-${id}`,
	title,
	severity,
	vulnerable_versions: '<1.0.0',
});

const audit = (packages) => parseAudit(JSON.stringify(packages));

describe('bun audit report', () => {
	test('fails when bun audit could not reach the registry', () => {
		expect(() => parseAudit('')).toThrow('nothing was checked');
		expect(() => parseAudit('ConnectionRefused')).toThrow(
			'nothing was checked',
		);
	});

	test('says so when there is nothing to report', () => {
		expect(renderReport(audit({}))).toBe(
			'No known vulnerabilities in `bun.lock`.\n',
		);
	});

	test('puts the most severe package first and links its worst advisory', () => {
		const report = renderReport(
			audit({
				alpha: [advisory('a', 'low')],
				zeta: [advisory('b', 'moderate'), advisory('c', 'critical')],
			}),
		);

		expect(report).toContain('2 packages with known vulnerabilities');
		expect(report).toContain(
			'| `zeta` | 1 critical, 1 moderate | [Problem c](https://github.com/advisories/GHSA-c) |',
		);
		expect(report.indexOf('`zeta`')).toBeLessThan(
			report.indexOf('`alpha`'),
		);
	});

	test('lists only what the pull request adds as new', () => {
		const base = audit({ alpha: [advisory('a', 'low')] });
		const current = audit({
			alpha: [advisory('a', 'low'), advisory('b', 'high')],
		});

		expect(findNew(current, base).map(({ url }) => url)).toEqual([
			'https://github.com/advisories/GHSA-b',
		]);
		expect(renderReport(base, base)).toStartWith(
			'This pull request adds no known vulnerabilities.',
		);
	});

	test('escapes advisory titles', () => {
		const report = renderReport(
			audit({
				alpha: [advisory('a', 'low', '@someone | <b>bad</b>\nline')],
			}),
		);

		expect(report).toContain('[&#64;someone \\| \\<b\\>bad\\</b\\> line]');
	});
});
