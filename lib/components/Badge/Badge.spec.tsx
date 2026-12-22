import { type IconType, WarningCircleIcon } from '@autoguru/icons';
import { render, screen } from '@testing-library/react';
import * as React from 'react';

import { Badge } from './Badge';
import * as styles from './Badge.css';

/** The badge's children, an icon by name and the label by its text. */
const parts = (container: HTMLElement) =>
	Array.from(
		container.querySelector('[data-od-component="badge"]')!.children,
	).map(
		(child) =>
			(child as HTMLElement).dataset.odComponent ?? child.textContent,
	);

describe('<Badge />', () => {
	it('should not throw', () =>
		expect(() => render(<Badge label="badge" />)).not.toThrow());

	it('should match snapshot with label', () => {
		expect(
			render(<Badge label="Hello World!" />).container.firstChild,
		).toMatchSnapshot();
	});

	it('should add a span element with the text value in it', () => {
		const { container } = render(
			<Badge className="badge-class" label="Hello World!" />,
		);
		expect(container).toHaveTextContent('Hello World!');
	});

	it('should pass on className to dom element', () => {
		const { container } = render(
			<Badge className="badge-class" label="Hello World!" />,
		);
		expect(container.firstChild!.firstChild).toHaveClass('badge-class');
	});

	describe('uppercase', () => {
		const filled = {
			colour: 'neutral',
			inverted: false,
			size: 'standard',
		} as const;

		it('should keep the uppercase look by default', () => {
			render(<Badge label="Titanium" testId="badge" />);
			const badge = screen.getByTestId('badge');
			expect(badge).toHaveClass(styles.styledBadge(filled));
			expect(badge).not.toHaveClass(styles.styledSentenceBadge(filled));
		});

		it('should take the sentence-case look only when opted out', () => {
			render(<Badge uppercase={false} label="Titanium" testId="badge" />);
			const badge = screen.getByTestId('badge');
			expect(badge).toHaveClass(styles.styledSentenceBadge(filled));
			expect(badge).not.toHaveClass(styles.styledBadge(filled));
		});
	});

	describe('with an icon', () => {
		it('should put the icon before the label by default', () => {
			const { container } = render(
				<Badge label="Overdue" icon={WarningCircleIcon} />,
			);
			expect(parts(container)).toEqual(['icon', 'Overdue']);
		});

		it('should put the icon after the label at the end position', () => {
			const { container } = render(
				<Badge
					label="Overdue"
					icon={WarningCircleIcon}
					iconPosition="end"
				/>,
			);
			expect(parts(container)).toEqual(['Overdue', 'icon']);
		});

		it('should hide the icon from assistive technology', () => {
			const { container } = render(
				<Badge label="Overdue" icon={WarningCircleIcon} />,
			);
			expect(container.querySelector('svg')).toHaveAttribute(
				'aria-hidden',
				'true',
			);
		});

		it('should hide an icon that carries its own accessible name', () => {
			const { container } = render(
				<Badge
					label="Overdue"
					icon={
						React.cloneElement(WarningCircleIcon, {
							'aria-label': 'Warning',
						}) as IconType
					}
				/>,
			);
			const svg = container.querySelector('svg');
			expect(svg).toHaveAttribute('aria-hidden', 'true');
			expect(svg).not.toHaveAttribute('aria-label');
		});

		it('should keep the label as the accessible text', () => {
			render(
				<Badge
					label="Overdue"
					icon={WarningCircleIcon}
					testId="badge"
				/>,
			);
			expect(screen.getByTestId('badge')).toHaveTextContent(/^Overdue$/);
		});

		it('should pass on className to dom element', () => {
			const { container } = render(
				<Badge
					className="badge-class"
					label="Overdue"
					icon={WarningCircleIcon}
				/>,
			);
			expect(container.firstChild!.firstChild).toHaveClass('badge-class');
		});
	});

	describe('in the ghost look', () => {
		it('should keep the label as the accessible text', () => {
			render(
				<Badge
					label="Overdue"
					look="ghost"
					colour="yellow"
					icon={WarningCircleIcon}
					testId="badge"
				/>,
			);
			expect(screen.getByTestId('badge')).toHaveTextContent(/^Overdue$/);
		});

		it('should give the icon a class of its own colour', () => {
			const { container } = render(
				<Badge
					label="Overdue"
					look="ghost"
					colour="yellow"
					icon={WarningCircleIcon}
				/>,
			);
			const icon = container.querySelector('[data-od-component="icon"]')!;
			expect(icon.className).toMatch(/ghostIcon_colour_yellow/);
		});

		it('should leave the icon in the label colour in the other looks', () => {
			const { container } = render(
				<Badge
					label="Overdue"
					colour="yellow"
					icon={WarningCircleIcon}
				/>,
			);
			const icon = container.querySelector('[data-od-component="icon"]')!;
			expect(icon.className).not.toMatch(/ghostIcon/);
		});

		it('should not warn when it has an icon', () => {
			const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

			render(
				<Badge
					label="Overdue"
					look="ghost"
					colour="yellow"
					icon={WarningCircleIcon}
				/>,
			);

			expect(warn).not.toHaveBeenCalled();
			warn.mockRestore();
		});

		it('should warn when it has no icon', () => {
			const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

			// @ts-expect-error - the union requires `icon` on a `ghost` badge.
			render(<Badge label="Overdue" look="ghost" />);

			expect(warn).toHaveBeenCalledWith(
				expect.stringContaining('`look="ghost"` needs an `icon`'),
			);
			warn.mockRestore();
		});
	});
});
