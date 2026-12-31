import { UserSquareIcon } from '@autoguru/icons';
import { composeStories } from '@storybook/react-vite';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { vi, afterEach } from 'vitest';

import { Icon } from '../Icon';

import { Button } from './Button';
import * as stories from './Button.stories';

const { Standard, ExtraSmall, PrimarySet, PrimaryOutlinedSet } =
	composeStories(stories);

/** The recipe emits `…outlined_true…` in the class name for the variant. */
const isOutlined = (button: HTMLElement) =>
	button.className.includes('outlined_true');

const hasAppearance = (button: HTMLElement, value: string) =>
	button.className.includes(`appearance_${value}`);

/** The spinner's wrapper carries the label-following class or it does not. */
const spinnerFollowsLabel = (container: HTMLElement) =>
	container
		.querySelector('[data-od-component="progress-spinner"]')
		?.className.includes('labelSpinner') ?? false;

describe('<Button />', () => {
	afterEach(() => {
		cleanup();
		vi.useRealTimers();
		vi.clearAllMocks();
	});

	// Test stories first
	it('renders the standard button story', async () => {
		render(<Standard />);
		const button = screen.getByRole('button', { name: 'Login' });
		expect(button).toBeInTheDocument();
		expect(button).toHaveAttribute('data-testid', 'storybook-button');
	});

	it('renders the extra small button story', async () => {
		render(<ExtraSmall />);
		const button = screen.getByRole('button');
		expect(button).toBeInTheDocument();
		expect(button).toHaveTextContent('Change car');
	});

	it('renders the primary set of buttons story', async () => {
		render(<PrimarySet />);
		const buttons = screen.getAllByRole('button');
		expect(buttons.length).toBeGreaterThan(0);
		// Test that the story renders multiple buttons as expected
		expect(buttons).toMatchSnapshot('primary-button-set');
	});

	it('renders the outlined primary set of buttons story', async () => {
		render(<PrimaryOutlinedSet />);
		const buttons = screen.getAllByRole('button');
		expect(buttons.length).toBeGreaterThan(0);
		expect(buttons).toMatchSnapshot('primary-outlined-button-set');
	});

	describe('outlined variant', () => {
		it('applies the outlined styles when asked', () => {
			render(
				<Button variant="primary" outlined>
					Click me
				</Button>,
			);
			expect(isOutlined(screen.getByRole('button'))).toBe(true);
		});

		it('leaves a plain primary button untouched', () => {
			render(<Button variant="primary">Click me</Button>);
			expect(isOutlined(screen.getByRole('button'))).toBe(false);
		});

		it('lets minimal win when both are set, since they are opposites', () => {
			render(
				<Button variant="primary" outlined minimal>
					Click me
				</Button>,
			);
			const button = screen.getByRole('button');
			expect(isOutlined(button)).toBe(false);
			expect(button.className).toContain('minimal_true');
		});

		it('is a complete no-op on intents that have no outlined tokens', () => {
			// the fill is gated on primary in CSS, so the spinner must be gated
			// too — otherwise a loading danger button gets a dark spinner on a
			// solid red fill
			const plain = render(
				<Button variant="danger" isLoading>
					Click me
				</Button>,
			).container.innerHTML;
			cleanup();
			const withOutlined = render(
				<Button variant="danger" outlined isLoading>
					Click me
				</Button>,
			).container.innerHTML;

			expect(withOutlined).toBe(plain);
		});

		it('gives a loading outlined button the dark spinner, not the light one', () => {
			const { container } = render(
				<Button variant="primary" outlined isLoading>
					Click me
				</Button>,
			);
			// a transparent fill needs the inverse (dark) spinner treatment
			expect(container.innerHTML).not.toContain('light');
		});
	});

	describe('appearance', () => {
		it.each([
			['primary', 'solid'],
			['primary', 'outlined'],
			['danger', 'solid'],
			['danger', 'outlined'],
			['secondary', 'outlined'],
			['secondary', 'ghost'],
		] as const)('applies %s × %s', (variant, appearance) => {
			render(
				<Button variant={variant} appearance={appearance}>
					Click me
				</Button>,
			);
			expect(hasAppearance(screen.getByRole('button'), appearance)).toBe(
				true,
			);
		});

		it('is absent unless asked for', () => {
			render(<Button variant="primary">Click me</Button>);
			expect(
				screen.getByRole('button').className.includes('appearance_'),
			).toBe(false);
		});

		it.each([
			['warning', 'solid'],
			['information', 'outlined'],
			['success', 'solid'],
			['brand', 'ghost'],
			// the class is covered, but not with this fill
			['primary', 'ghost'],
			['danger', 'ghost'],
			['secondary', 'solid'],
		] as const)('is a complete no-op on %s × %s', (variant, appearance) => {
			const plain = render(
				<Button variant={variant} isLoading>
					Click me
				</Button>,
			).container.innerHTML;
			cleanup();
			const withAppearance = render(
				<Button variant={variant} appearance={appearance} isLoading>
					Click me
				</Button>,
			).container.innerHTML;

			expect(withAppearance).toBe(plain);
		});

		it('lets minimal win, since they are opposites', () => {
			render(
				<Button variant="primary" appearance="solid" minimal>
					Click me
				</Button>,
			);
			const button = screen.getByRole('button');
			expect(button.className.includes('appearance_')).toBe(false);
			expect(button.className).toContain('minimal_true');
		});

		it('wins over outlined, so the two fills never stack', () => {
			render(
				<Button variant="primary" appearance="solid" outlined>
					Click me
				</Button>,
			);
			const button = screen.getByRole('button');
			expect(hasAppearance(button, 'solid')).toBe(true);
			expect(isOutlined(button)).toBe(false);
		});

		it.each(['solid', 'outlined'] as const)(
			'gives a loading primary %s button a spinner in the label colour',
			(appearance) => {
				// a tenant brand decides the label colour, so neither fixed
				// spinner suits every fill
				const { container } = render(
					<Button variant="primary" appearance={appearance} isLoading>
						Click me
					</Button>,
				);
				expect(spinnerFollowsLabel(container)).toBe(true);
			},
		);

		it('leaves the established spinner alone without appearance', () => {
			const { container } = render(
				<Button variant="primary" isLoading>
					Click me
				</Button>,
			);
			expect(spinnerFollowsLabel(container)).toBe(false);
		});
	});

	// Test core component behavior
	it('renders as button element by default', () => {
		render(<Button>Click me</Button>);
		const button = screen.getByRole('button', { name: 'Click me' });
		expect(button.tagName).toBe('BUTTON');
		expect(button).toHaveAttribute('type', 'button');
	});

	it('renders as custom element when using "as" prop', () => {
		render(<Button as={<a href="/test" />}>Link button</Button>);
		const link = screen.getByRole('link', { name: 'Link button' });
		expect(link.tagName).toBe('A');
		expect(link).toHaveAttribute('href', '/test');
	});

	it('merges custom className with component styles', () => {
		render(<Button className="custom-class">Button</Button>);
		const button = screen.getByRole('button', { name: 'Button' });
		expect(button.className).toContain('custom-class');
	});

	// Test interactive behavior
	it('handles click events', async () => {
		const user = userEvent.setup();
		const handleClick = vi.fn();
		render(<Button onClick={handleClick}>Clickable</Button>);

		const button = screen.getByRole('button', { name: 'Clickable' });
		await user.click(button);

		expect(handleClick).toHaveBeenCalledTimes(1);
	});

	// Test disabled state
	it('disables button when disabled prop is true', () => {
		render(<Button disabled>Disabled button</Button>);
		const button = screen.getByRole('button', { name: 'Disabled button' });
		expect(button).toBeDisabled();
	});

	it('prevents click events when disabled', async () => {
		const handleClick = vi.fn();
		render(
			<Button disabled onClick={handleClick}>
				Disabled
			</Button>,
		);

		const button = screen.getByRole('button', { name: 'Disabled' });
		await fireEvent.click(button);

		expect(handleClick).not.toHaveBeenCalled();
	});

	// Test loading state
	it('shows loading state and disables button when isLoading is true', () => {
		render(<Button isLoading>Loading button</Button>);
		const button = screen.getByRole('button', { name: 'loading' });
		expect(button).toBeDisabled();
		expect(button).toHaveAttribute('data-loading');
		expect(button).toHaveAttribute('aria-label', 'loading');
	});

	// Test icon-only buttons
	it('handles icon-only buttons correctly', () => {
		render(
			<Button aria-label="Account">
				<Icon icon={UserSquareIcon} />
			</Button>,
		);
		const button = screen.getByRole('button', { name: 'Account' });
		expect(button).toBeInTheDocument();
		const svg = button.querySelector('svg');
		expect(svg).toBeInTheDocument();
	});

	// Test accessibility
	it('supports custom aria-label', () => {
		render(<Button aria-label="Custom label">Button</Button>);
		const button = screen.getByRole('button', { name: 'Custom label' });
		expect(button).toBeInTheDocument();
	});

	it('supports an accessible description', () => {
		render(
			<>
				<Button aria-describedby="button-description">Button</Button>
				<span id="button-description">Button description</span>
			</>,
		);

		expect(
			screen.getByRole('button', { name: 'Button' }),
		).toHaveAccessibleDescription('Button description');
	});

	const ARIA_PRESSED = 'aria-pressed';

	it('forwards aria-pressed so the button can act as a toggle', () => {
		const { rerender } = render(
			<Button aria-label="Dictate" aria-pressed={false}>
				<Icon icon={UserSquareIcon} />
			</Button>,
		);
		const button = screen.getByRole('button', { name: 'Dictate' });
		expect(button).toHaveAttribute(ARIA_PRESSED, 'false');

		rerender(
			<Button aria-label="Dictate" aria-pressed>
				<Icon icon={UserSquareIcon} />
			</Button>,
		);
		expect(button).toHaveAttribute(ARIA_PRESSED, 'true');
		expect(screen.getByRole('button', { pressed: true })).toBe(button);
	});

	it('renders no aria-pressed attribute by default', () => {
		render(<Button>Not a toggle</Button>);
		expect(
			screen.getByRole('button', { name: 'Not a toggle' }),
		).not.toHaveAttribute(ARIA_PRESSED);
	});

	it('keeps the aria-pressed of an as element when the prop is unset', () => {
		render(
			<Button as={<button type="button" aria-pressed="true" />}>
				Own toggle
			</Button>,
		);
		expect(
			screen.getByRole('button', { name: 'Own toggle' }),
		).toHaveAttribute(ARIA_PRESSED, 'true');
	});

	const ARIA_BUSY = 'aria-busy';

	it('forwards aria-busy so a button that keeps its label can say it is working', () => {
		const { rerender } = render(<Button aria-busy>Load more</Button>);
		const button = screen.getByRole('button', { name: 'Load more' });
		expect(button).toHaveAttribute(ARIA_BUSY, 'true');
		expect(button).toBeEnabled();

		rerender(<Button aria-busy={false}>Load more</Button>);
		expect(button).toHaveAttribute(ARIA_BUSY, 'false');
	});

	it('renders no aria-busy attribute by default', () => {
		render(<Button>Not busy</Button>);
		expect(
			screen.getByRole('button', { name: 'Not busy' }),
		).not.toHaveAttribute(ARIA_BUSY);
	});

	it('keeps the aria-busy of an as element when the prop is unset', () => {
		render(
			<Button as={<button type="button" aria-busy="true" />}>
				Own state
			</Button>,
		);
		expect(
			screen.getByRole('button', { name: 'Own state' }),
		).toHaveAttribute(ARIA_BUSY, 'true');
	});

	it('is keyboard accessible', async () => {
		const user = userEvent.setup();
		const handleClick = vi.fn();
		render(<Button onClick={handleClick}>Keyboard accessible</Button>);

		const button = screen.getByRole('button', {
			name: 'Keyboard accessible',
		});

		// Test focus
		button.focus();
		expect(button).toHaveFocus();

		// Test Enter key activation
		await user.keyboard('{Enter}');
		expect(handleClick).toHaveBeenCalledTimes(1);

		// Test Space key activation
		await user.keyboard(' ');
		expect(handleClick).toHaveBeenCalledTimes(2);

		// Test that button can lose focus
		button.blur();
		expect(button).not.toHaveFocus();
	});

	// Test ref forwarding
	it('forwards ref to the underlying button element', () => {
		const buttonRef = React.createRef<HTMLButtonElement>();
		render(<Button ref={buttonRef}>Ref Button</Button>);

		const button = screen.getByRole('button', { name: 'Ref Button' });
		expect(buttonRef.current).toBe(button);
		expect(buttonRef.current).toBeInstanceOf(HTMLButtonElement);
	});

	it('forwards ref when using custom "as" element', () => {
		const linkRef = React.createRef<HTMLAnchorElement>();
		render(
			<Button
				ref={linkRef as React.Ref<HTMLButtonElement>}
				as={<a href="/test" />}
			>
				Link Button
			</Button>,
		);

		const link = screen.getByRole('link', { name: 'Link Button' });
		expect(linkRef.current).toBe(link);
		expect(linkRef.current).toBeInstanceOf(HTMLAnchorElement);
	});

	// Test additional props and edge cases
	it('handles different button types', () => {
		render(<Button type="submit">Submit Button</Button>);
		const button = screen.getByRole('button', { name: 'Submit Button' });
		expect(button).toHaveAttribute('type', 'submit');
	});

	it('applies custom id', () => {
		render(<Button id="custom-id">Custom ID Button</Button>);
		const button = screen.getByRole('button', { name: 'Custom ID Button' });
		expect(button).toHaveAttribute('id', 'custom-id');
	});

	it('handles focus and blur events', async () => {
		const handleFocus = vi.fn();
		const handleBlur = vi.fn();
		render(
			<Button onFocus={handleFocus} onBlur={handleBlur}>
				Focus Button
			</Button>,
		);

		const button = screen.getByRole('button', { name: 'Focus Button' });

		button.focus();
		expect(handleFocus).toHaveBeenCalledTimes(1);

		button.blur();
		expect(handleBlur).toHaveBeenCalledTimes(1);
	});

	it('handles mouse events', async () => {
		const user = userEvent.setup();
		const handleMouseEnter = vi.fn();
		const handleMouseLeave = vi.fn();
		render(
			<Button
				onMouseEnter={handleMouseEnter}
				onMouseLeave={handleMouseLeave}
			>
				Mouse Button
			</Button>,
		);

		const button = screen.getByRole('button', { name: 'Mouse Button' });

		await user.hover(button);
		expect(handleMouseEnter).toHaveBeenCalledTimes(1);

		await user.unhover(button);
		expect(handleMouseLeave).toHaveBeenCalledTimes(1);
	});
});
