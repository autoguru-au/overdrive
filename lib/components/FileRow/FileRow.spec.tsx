import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import { FileRow } from './FileRow';

const renderName = (name: string) => {
	const { container } = render(
		<FileRow
			name={name}
			progressLabel={`Uploading ${name}`}
			status="queued"
		/>,
	);
	const drawn = container.querySelector('[dir="auto"]') as HTMLElement;

	return {
		drawn,
		pieces: Array.from(drawn.children, (piece) => piece.textContent),
	};
};

const NAME = 'fleet-vehicles-2026.csv';

describe('<FileRow />', () => {
	it('keeps the whole name for assistive technology and in the title', () => {
		const { drawn } = renderName(NAME);

		// Matched on its own text: the copy that is read out, not the drawn pieces.
		expect(
			screen.getByText(NAME).closest('[aria-hidden="true"]'),
		).toBeNull();
		expect(screen.getByTitle(NAME)).toBeInTheDocument();
		expect(drawn).toHaveAttribute('aria-hidden', 'true');
	});

	it('draws the extension and the four characters before it as the end that always shows', () => {
		expect(renderName(NAME).pieces).toEqual([
			'fleet-vehicles-',
			'2026.csv',
		]);
	});

	it('keeps a character made of several code points in one piece', () => {
		expect(renderName('family-👨‍👩‍👧‍👦.png').pieces).toEqual([
			'fami',
			'ly-👨‍👩‍👧‍👦.png',
		]);
	});

	it('splits a Persian name with a Latin extension', () => {
		expect(renderName('خودروهای-ناوگان-2026.csv').pieces).toEqual([
			'خودروهای-ناوگان-',
			'2026.csv',
		]);
	});

	it('does not split a name where its direction changes at the cut', () => {
		expect(renderName('گزارش-بازدید-Q3-2026.pdf').pieces).toEqual([
			'گزارش-بازدید-Q3-2026.pdf',
			'',
		]);
	});

	it('draws a short name whole as the end', () => {
		expect(renderName('a.csv').pieces).toEqual(['', 'a.csv']);
	});

	it.each([
		['no dot', 'README'],
		['a leading dot only', '.env'],
		['a space after the last dot', 'Minutes 2.5 final'],
		[
			'more than ten characters after the last dot',
			'backup.notanextension',
		],
	])('cuts a name with %s at its end', (_, name) => {
		expect(renderName(name).pieces).toEqual([name, '']);
	});
});
