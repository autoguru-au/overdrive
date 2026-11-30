import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import { font } from '../../styles/typography.css';

import { Text } from './Text';

const classesOf = (testId: string) =>
	screen.getByTestId(testId).className.split(/\s+/).filter(Boolean);

describe('<Text />', () => {
	it('should render children as text content', () => {
		render(<Text>Hello World</Text>);

		const text = screen.getByText('Hello World');
		expect(text).toBeInTheDocument();
	});

	it('should render as different elements when using "as" prop', () => {
		render(
			<Text as="span" testId="text-span">
				Span text
			</Text>,
		);

		const element = screen.getByTestId('text-span');
		expect(element.tagName).toBe('SPAN');
		expect(element).toHaveTextContent('Span text');
	});

	it('should apply size variants correctly', () => {
		render(
			<Text size="7" testId="large-text">
				Large text
			</Text>,
		);

		const element = screen.getByTestId('large-text');
		expect(element).toBeInTheDocument();
		expect(element).toHaveTextContent('Large text');
	});

	it('should apply color styling', () => {
		render(
			<Text colour="primary" testId="colored-text">
				Colored text
			</Text>,
		);

		const element = screen.getByTestId('colored-text');
		expect(element).toBeInTheDocument();
		expect(element).toHaveTextContent('Colored text');
	});

	it('should add no class when family and tabularNums are unset', () => {
		render(
			<>
				<Text testId="plain">Plain</Text>
				<Text family={undefined} tabularNums={false} testId="unset">
					Unset
				</Text>
			</>,
		);

		expect(classesOf('plain')).not.toContain(font());
		expect(classesOf('unset')).toEqual(classesOf('plain'));
	});

	it('should only append classes for family and tabularNums', () => {
		render(
			<>
				<Text testId="plain">Plain</Text>
				<Text family="mono" testId="mono">
					Mono
				</Text>
				<Text tabularNums testId="tabular">
					Tabular
				</Text>
			</>,
		);

		const plain = classesOf('plain');
		// the recipe appends its base class and one variant class
		for (const [testId, variant] of [
			['mono', 'family_mono'],
			['tabular', 'tabularNums_true'],
		]) {
			const classes = classesOf(testId);
			expect(classes.slice(0, plain.length)).toEqual(plain);
			expect(classes).toHaveLength(plain.length + 2);
			expect(classes.at(-1)).toContain(variant);
		}
	});

	it('should handle weight and transform properties', () => {
		render(
			<Text weight="bold" transform="uppercase" testId="styled-text">
				Styled text
			</Text>,
		);

		const element = screen.getByTestId('styled-text');
		expect(element).toBeInTheDocument();
		expect(element).toHaveTextContent('Styled text');
	});
});
