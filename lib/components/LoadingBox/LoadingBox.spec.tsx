import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';

import { Box } from '../Box';
import { Text } from '../Text';

import { LoadingBox } from './LoadingBox';
import * as styles from './LoadingBox.css';

describe('<LoadingBox />', () => {
	beforeEach(() => {
		// Mock Math.random for consistent testing
		vi.spyOn(Math, 'random').mockReturnValue(0.5);
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('renders with default props', () => {
		render(<LoadingBox data-testid="loading-box" />);

		const box = screen.getByTestId('loading-box');
		expect(box).toBeInTheDocument();
		expect(box).toHaveAttribute('data-od-component', 'loading-box');
	});

	it('renders with custom className', () => {
		render(
			<LoadingBox className="custom-class" data-testid="loading-box" />,
		);

		const box = screen.getByTestId('loading-box');
		expect(box).toHaveClass('custom-class');
	});

	it('renders without blinking when blinking is false', () => {
		render(<LoadingBox blinking={false} data-testid="loading-box" />);

		const box = screen.getByTestId('loading-box');
		expect(box).toBeInTheDocument();
	});

	it('renders with random width when randomWidth is true', () => {
		render(<LoadingBox randomWidth data-testid="loading-box" />);

		const box = screen.getByTestId('loading-box');
		// With Math.random mocked to 0.5, width should be 50%
		expect(box).toHaveStyle('width: 50%');
	});

	it('renders with full width by default', () => {
		render(<LoadingBox data-testid="loading-box" />);

		const box = screen.getByTestId('loading-box');
		expect(box).not.toHaveStyle('width: 50%');
	});

	it('passes through Box props', () => {
		render(<LoadingBox padding="4" margin="2" data-testid="loading-box" />);

		const box = screen.getByTestId('loading-box');
		expect(box).toBeInTheDocument();
	});

	it('renders with valid background color', () => {
		render(
			<LoadingBox backgroundColour="gray300" data-testid="loading-box" />,
		);

		const box = screen.getByTestId('loading-box');
		expect(box).toBeInTheDocument();
	});

	it('renders with custom display prop', () => {
		render(<LoadingBox display="inline" data-testid="loading-box" />);

		const box = screen.getByTestId('loading-box');
		expect(box).toBeInTheDocument();
	});

	it('renders with custom element type', () => {
		render(<LoadingBox as="div" data-testid="loading-box" />);

		const box = screen.getByTestId('loading-box');
		expect(box.tagName.toLowerCase()).toBe('div');
	});

	it('generates different random widths', () => {
		// Test the random width function indirectly
		vi.spyOn(Math, 'random').mockReturnValue(0.8);

		render(<LoadingBox randomWidth data-testid="random-box" />);

		const box = screen.getByTestId('random-box');
		// With Math.random = 0.8, width should be 56% (0.8 * 20 + 40)
		expect(box).toHaveStyle('width: 56%');
	});

	it('handles min and max random width boundaries', () => {
		// Test with min value (Math.random = 0)
		vi.spyOn(Math, 'random').mockReturnValue(0);

		const { rerender } = render(
			<LoadingBox randomWidth data-testid="min-box" />,
		);

		let box = screen.getByTestId('min-box');
		expect(box).toHaveStyle('width: 40%');

		// Test with max value (Math.random = 1)
		vi.spyOn(Math, 'random').mockReturnValue(1);

		rerender(<LoadingBox randomWidth data-testid="max-box" />);

		box = screen.getByTestId('max-box');
		expect(box).toHaveStyle('width: 60%');
	});

	describe('defaults unchanged', () => {
		it('renders the same markup as before the opt-in props', () => {
			const { container } = render(<LoadingBox />);
			const { container: expected } = render(
				<Box
					as="span"
					display="block"
					width="full"
					backgroundColour="gray200"
					className={[styles.root, styles.blinking, '']}
					style={{ width: undefined }}
					odComponent="loading-box"
				/>,
			);

			expect(container.innerHTML).toBe(expected.innerHTML);
		});

		it('adds no role, label or text line class', () => {
			render(<LoadingBox data-testid="loading-box" />);

			const box = screen.getByTestId('loading-box');
			expect(box).not.toHaveAttribute('role');
			expect(box).not.toHaveAttribute('aria-label');
			expect(box).toBeEmptyDOMElement();
			expect(box).not.toHaveClass(styles.textLine);
			expect(box).toHaveClass(styles.root, styles.blinking);
		});
	});

	describe('textLine', () => {
		it('adds the text line class to the box', () => {
			render(
				<Text as="p">
					<LoadingBox textLine data-testid="loading-box" />
				</Text>,
			);

			const box = screen.getByTestId('loading-box');
			expect(box).toHaveClass(
				styles.root,
				styles.blinking,
				styles.textLine,
			);
		});
	});

	describe('lines', () => {
		it('renders one placeholder per line inside the box', () => {
			render(<LoadingBox lines={3} data-testid="loading-box" />);

			const box = screen.getByTestId('loading-box');
			expect(box).toHaveAttribute('data-od-component', 'loading-box');
			expect(box).not.toHaveClass(styles.root);
			expect(box.children).toHaveLength(3);
			for (const line of Array.from(box.children)) {
				expect(line).toHaveClass(styles.root, styles.blinking);
				expect(line).not.toHaveClass(styles.textLine);
			}
		});

		it('passes textLine and blinking to each line', () => {
			render(
				<LoadingBox
					lines={2}
					textLine
					blinking={false}
					data-testid="loading-box"
				/>,
			);

			const lines = Array.from(
				screen.getByTestId('loading-box').children,
			);
			expect(lines).toHaveLength(2);
			for (const line of lines) {
				expect(line).toHaveClass(styles.textLine);
				expect(line).not.toHaveClass(styles.blinking);
			}
		});

		it('ends a stack of lines short', () => {
			render(<LoadingBox lines={3} data-testid="loading-box" />);

			const [first, second, last] = Array.from(
				screen.getByTestId('loading-box').children,
			);
			expect(first).not.toHaveClass(styles.lastLine);
			expect(second).not.toHaveClass(styles.lastLine);
			expect(last).toHaveClass(styles.lastLine);
		});

		it('keeps a single box full width', () => {
			render(<LoadingBox data-testid="loading-box" />);

			expect(screen.getByTestId('loading-box')).not.toHaveClass(
				styles.lastLine,
			);
		});

		it('rounds each line and leaves the wrapper square', () => {
			render(
				<>
					<LoadingBox lines={2} data-testid="square" />
					<LoadingBox
						lines={2}
						borderRadius="sm"
						data-testid="rounded"
					/>
				</>,
			);

			const square = screen.getByTestId('square');
			const rounded = screen.getByTestId('rounded');
			expect(rounded.className).toBe(square.className);
			for (const [index, line] of Array.from(rounded.children).entries())
				expect(line.className).not.toBe(
					square.children[index].className,
				);
		});

		it('rounds a text line with a clip, not a border radius', () => {
			render(
				<>
					<LoadingBox textLine data-testid="square" />
					<LoadingBox
						textLine
						borderRadius="pill"
						data-testid="single"
					/>
					<LoadingBox
						textLine
						lines={2}
						borderRadius="pill"
						data-testid="stack"
					/>
				</>,
			);

			const square = screen.getByTestId('square');
			const single = screen.getByTestId('single');
			expect(square).not.toHaveClass(styles.textLineRadius.pill);
			expect(single).toHaveClass(styles.textLineRadius.pill);
			expect(
				single.className.replace(styles.textLineRadius.pill, '').trim(),
			).toBe(square.className);
			for (const line of Array.from(screen.getByTestId('stack').children))
				expect(line).toHaveClass(styles.textLineRadius.pill);
		});

		it('renders a single box for lines={1}', () => {
			const { container } = render(<LoadingBox lines={1} />);
			const { container: expected } = render(<LoadingBox />);

			expect(container.innerHTML).toBe(expected.innerHTML);
		});
	});

	describe('statusLabel', () => {
		it('makes the box a status region with a visually hidden label', () => {
			render(<LoadingBox statusLabel="Loading quotes" />);

			const status = screen.getByRole('status');
			expect(status).toHaveAttribute('data-od-component', 'loading-box');
			expect(status).toHaveTextContent('Loading quotes');
			expect(screen.getByText('Loading quotes')).toHaveAttribute(
				'data-od-component',
				'visually-hidden',
			);
		});

		it('labels the wrapper once when combined with lines', () => {
			render(<LoadingBox lines={2} statusLabel="Loading quotes" />);

			const status = screen.getByRole('status');
			expect(status).toHaveTextContent('Loading quotes');
			expect(screen.getAllByText('Loading quotes')).toHaveLength(1);
			expect(
				status.querySelectorAll(`.${styles.root.split(' ')[0]}`),
			).toHaveLength(2);
		});
	});
});
