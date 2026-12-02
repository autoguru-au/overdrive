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
	const [stem, tail] = Array.from(drawn.children, (piece) => ({
		// The piece's own text, without the characters it shares with the other piece.
		own: Array.from(piece.childNodes, (node) =>
			node.nodeType === Node.TEXT_NODE ? node.textContent : '',
		).join(''),
		shared: piece.querySelector('span')?.textContent ?? '',
	}));

	return {
		drawn,
		/** The stem and the end as a row wider than compact draws them. */
		pieces: [stem.own, tail.shared + tail.own],
		/** The stem and the end as a compact row draws them. */
		compactPieces: [stem.own + stem.shared, tail.own],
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

	it('keeps two characters before the extension in a compact row, and gives the other two to the stem', () => {
		expect(renderName(NAME).compactPieces).toEqual([
			'fleet-vehicles-20',
			'26.csv',
		]);
	});

	it('keeps the four-character end in a compact row where the shorter cut would change direction', () => {
		// The four-character cut falls in the Persian, the two-character one after the Latin "ab".
		const { pieces, compactPieces } = renderName('گزارش-سالانهab12.pdf');

		expect(pieces).toEqual(['گزارش-سالانه', 'ab12.pdf']);
		expect(compactPieces).toEqual(['گزارش-سالانه', 'ab12.pdf']);
	});

	it('keeps a character made of several code points in one piece', () => {
		const { pieces, compactPieces } = renderName('family-👨‍👩‍👧‍👦.png');

		expect(pieces).toEqual(['fami', 'ly-👨‍👩‍👧‍👦.png']);
		expect(compactPieces).toEqual(['family', '-👨‍👩‍👧‍👦.png']);
	});

	it('splits a Persian name with a Latin extension', () => {
		const { pieces, compactPieces } = renderName('سوابق-سرویس-ناوگان.xlsx');

		expect(pieces).toEqual(['سوابق-سرویس-نا', 'وگان.xlsx']);
		expect(compactPieces).toEqual(['سوابق-سرویس-ناوگ', 'ان.xlsx']);
	});

	it('keeps the four-character end in a compact row where the shorter cut would split a number in a right-to-left name', () => {
		const { pieces, compactPieces } = renderName(
			'خودروهای-ناوگان-2026.csv',
		);

		expect(pieces).toEqual(['خودروهای-ناوگان-', '2026.csv']);
		expect(compactPieces).toEqual(['خودروهای-ناوگان-', '2026.csv']);
	});

	it.each([
		['digits', 'گزارش-12345.pdf'],
		['a number with a separator', 'گزارش-12,345.pdf'],
		['a number with a hyphen', 'גרסה-12-345.pdf'],
		['a hyphenated date', 'گزارش-۱۴۰۵-۸-۱۲.pdf'],
	])(
		'does not split a right-to-left name where the cut would split %s',
		(_, name) => {
			expect(renderName(name).pieces).toEqual([name, '']);
		},
	);

	it('keeps the four-character end in a compact row where the shorter cut would split a number with a separator', () => {
		expect(renderName('نسخه-2.10.pdf').compactPieces).toEqual([
			'نسخه-',
			'2.10.pdf',
		]);
	});

	it('keeps a number in Persian digits whole in the end of a compact row', () => {
		expect(renderName('گواهی-۱۴۰۵.pdf').compactPieces).toEqual([
			'گواهی-',
			'۱۴۰۵.pdf',
		]);
	});

	it('does not split a name with no letters where the cut would split a number', () => {
		expect(renderName('2026-0115.123').pieces).toEqual([
			'2026-0115.123',
			'',
		]);
	});

	it('splits a number at the cut in a left-to-right name', () => {
		expect(renderName('report-12345.pdf').compactPieces).toEqual([
			'report-123',
			'45.pdf',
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
		expect(renderName('a.csv').compactPieces).toEqual(['', 'a.csv']);
		expect(renderName('abc.csv').pieces).toEqual(['', 'abc.csv']);
		expect(renderName('abc.csv').compactPieces).toEqual(['a', 'bc.csv']);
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
