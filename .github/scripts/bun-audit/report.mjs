// Turns `bun audit --json` output into a Markdown report.
//
//   bun report.mjs <audit.json> [base-audit.json]
//
// With a base audit, advisories that aren't in it are listed first as new.
import { readFileSync } from 'node:fs';

const SEVERITIES = ['critical', 'high', 'moderate', 'low'];

/**
 * `bun audit` exits 1 both when it finds advisories and when it can't reach the
 * registry. Only the first writes JSON, so a parse failure has to fail the job
 * instead of reading as a clean result.
 */
export function parseAudit(text) {
	let audit;
	try {
		audit = JSON.parse(text);
	} catch {
		throw new Error(
			'bun audit did not return JSON, so nothing was checked.',
		);
	}
	return Object.entries(audit).flatMap(([name, advisories]) =>
		advisories.map(({ url, title, severity }) => ({
			name,
			url,
			title,
			severity,
		})),
	);
}

export function findNew(current, base) {
	const known = new Set(base.map(({ name, url }) => `${name} ${url}`));
	return current.filter(({ name, url }) => !known.has(`${name} ${url}`));
}

const rank = ({ severity }) => {
	const index = SEVERITIES.indexOf(severity);
	return index === -1 ? SEVERITIES.length : index;
};

// Titles are written by third parties. This keeps them from breaking the table
// or mentioning anyone.
const escape = (text) =>
	text
		.replace(/\s+/g, ' ')
		.replace(/[\\|[\]<>`*_]/g, '\\$&')
		.replaceAll('@', '&#64;');

function counts(advisories) {
	return SEVERITIES.map((severity) => [
		advisories.filter((advisory) => advisory.severity === severity).length,
		severity,
	])
		.filter(([count]) => count > 0)
		.map(([count, severity]) => `${count} ${severity}`)
		.join(', ');
}

function table(advisories) {
	const byPackage = Map.groupBy(advisories, ({ name }) => name);
	const rows = [...byPackage]
		.map(([name, found]) => [
			name,
			found.toSorted((a, b) => rank(a) - rank(b)),
		])
		.toSorted(
			([a, [worstA]], [b, [worstB]]) =>
				rank(worstA) - rank(worstB) || a.localeCompare(b),
		)
		.map(
			([name, found]) =>
				`| \`${name}\` | ${counts(found)} | [${escape(found[0].title)}](${found[0].url}) |`,
		);
	return [
		'| Package | Advisories | Most severe |',
		'| --- | --- | --- |',
		...rows,
	].join('\n');
}

export function renderReport(current, base) {
	const sections = [];
	if (base) {
		const added = findNew(current, base);
		sections.push(
			added.length > 0
				? `## New in this pull request\n\n${table(added)}`
				: 'This pull request adds no known vulnerabilities.',
		);
	}
	if (current.length === 0) {
		sections.push('No known vulnerabilities in `bun.lock`.');
	} else {
		const packages = new Set(current.map(({ name }) => name)).size;
		sections.push(
			`## Everything in \`bun.lock\`\n\n${packages} packages with known vulnerabilities: ${counts(current)}.\n\n${table(current)}`,
			'Run `bun why <package>` to see what brings a package in.',
		);
	}
	return `${sections.join('\n\n')}\n`;
}

if (import.meta.main) {
	const [current, base] = process.argv
		.slice(2)
		.map((path) => parseAudit(readFileSync(path, 'utf8')));
	process.stdout.write(renderReport(current, base));
}
