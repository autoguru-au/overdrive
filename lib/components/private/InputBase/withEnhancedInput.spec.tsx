import { render, screen } from '@testing-library/react';
import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { AutoSuggest } from '../../AutoSuggest/AutoSuggest';
import { ColourInput } from '../../ColourInput/ColourInput';
import { NumberInput } from '../../NumberInput/NumberInput';
import { SelectInput } from '../../SelectInput/SelectInput';
import { TextAreaInput } from '../../TextAreaInput/TextAreaInput';
import { TextInput } from '../../TextInput/TextInput';

const HINT = 'Enter the 11 digits.';

const base = { name: 'number', placeholder: 'Business number' };

const inputs = {
	TextInput,
	TextAreaInput,
	NumberInput,
	SelectInput,
	ColourInput: (props) => <ColourInput value="#000000" {...props} />,
	AutoSuggest: (props) => (
		<AutoSuggest inlineOptions suggestions={[]} value={null} {...props} />
	),
};

/** The native control, which AutoSuggest nests in a combobox of its own. */
const controlOf = (container: HTMLElement) =>
	container.querySelector<HTMLElement>('input, select, textarea')!;

beforeEach(() => {
	// AutoSuggest asks for the width of the screen.
	vi.stubGlobal('matchMedia', () => ({
		matches: true,
		addEventListener: vi.fn(),
		removeEventListener: vi.fn(),
	}));

	return () => vi.unstubAllGlobals();
});

describe.each(Object.entries(inputs))('hint and error of %s', (_, Input) => {
	it('describes the control by its hint', () => {
		const { container } = render(<Input {...base} hintText={HINT} />);

		expect(controlOf(container)).toHaveAccessibleDescription(HINT);
		expect(controlOf(container)).not.toHaveAttribute('aria-invalid');
	});

	it('says that the control is invalid, and why', () => {
		const { container } = render(
			<Input {...base} isTouched isValid={false} hintText={HINT} />,
		);

		expect(controlOf(container)).toBeInvalid();
		expect(controlOf(container)).toHaveAccessibleDescription(HINT);
	});

	it('reads the description of the caller before the hint', () => {
		const { container } = render(
			<>
				<p id="own">As on your certificate.</p>
				<Input {...base} aria-describedby="own" hintText={HINT} />
			</>,
		);

		expect(controlOf(container)).toHaveAccessibleDescription(
			`As on your certificate. ${HINT}`,
		);
	});

	it.each([
		['there is no hint', {}],
		['a line is only reserved', { reserveHintSpace: true }],
		[
			'the control is disabled',
			{
				disabled: true,
				hintText: HINT,
				isTouched: true,
				isValid: false,
				reserveHintSpace: true,
			},
		],
	])('points at nothing when %s', (__, props) => {
		const { container } = render(<Input {...base} {...props} />);

		expect(controlOf(container)).not.toHaveAttribute('aria-describedby');
		expect(controlOf(container)).not.toHaveAttribute('aria-invalid');
	});
});

describe('withEnhancedInput', () => {
	it('is not invalid when it is valid, or not touched yet', () => {
		render(
			<>
				<TextInput {...base} isTouched isValid />
				<TextInput {...base} isValid={false} />
			</>,
		);

		for (const input of screen.getAllByRole('textbox'))
			expect(input).not.toHaveAttribute('aria-invalid');
	});

	it('leaves the last word on aria-invalid to the caller', () => {
		render(
			<TextInput
				{...base}
				isTouched
				isValid={false}
				aria-invalid={false}
			/>,
		);

		expect(screen.getByRole('textbox')).toHaveAttribute(
			'aria-invalid',
			'false',
		);
	});

	it('keeps the hints of two fields with one name apart', () => {
		render(
			<>
				<TextInput {...base} hintText="The first." />
				<TextInput {...base} hintText="The second." />
			</>,
		);

		const [first, second] = screen.getAllByRole('textbox');
		expect(first).toHaveAccessibleDescription('The first.');
		expect(second).toHaveAccessibleDescription('The second.');
	});
});
