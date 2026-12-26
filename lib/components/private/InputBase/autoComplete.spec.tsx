import { render } from '@testing-library/react';
import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { AutoSuggest } from '../../AutoSuggest/AutoSuggest';
import { ColourInput } from '../../ColourInput/ColourInput';
import { NumberInput } from '../../NumberInput/NumberInput';
import { SelectInput } from '../../SelectInput/SelectInput';
import { TextAreaInput } from '../../TextAreaInput/TextAreaInput';
import { TextInput } from '../../TextInput/TextInput';

const base = { name: 'field', placeholder: 'Field' };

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

const controlOf = (container: HTMLElement) =>
	container.querySelector('input, select, textarea');

beforeEach(() => {
	// AutoSuggest asks for the width of the screen.
	vi.stubGlobal('matchMedia', () => ({
		matches: true,
		addEventListener: vi.fn(),
		removeEventListener: vi.fn(),
	}));

	return () => vi.unstubAllGlobals();
});

describe.each(Object.entries(inputs))('autocomplete of %s', (_, Input) => {
	it('is off when the caller says nothing', () => {
		const { container, rerender } = render(<Input {...base} />);
		expect(controlOf(container)).toHaveAttribute('autocomplete', 'off');

		// What a wrapper passes on when it was given nothing itself.
		rerender(<Input {...base} autoComplete={undefined} />);
		expect(controlOf(container)).toHaveAttribute('autocomplete', 'off');
	});

	it('is what the caller says', () => {
		const { container } = render(
			<Input {...base} autoComplete="postal-code" />,
		);

		expect(controlOf(container)).toHaveAttribute(
			'autocomplete',
			'postal-code',
		);
	});
});
