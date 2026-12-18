import { CheckCircleIcon } from '@autoguru/icons';
import { render, screen } from '@testing-library/react';
import * as React from 'react';

import { Badge } from './Badge';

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

	describe('with an icon', () => {
		it('should hide the icon and keep the label as the text', () => {
			const { container } = render(
				<Badge icon={CheckCircleIcon} label="Roadworthy" />,
			);

			expect(screen.getByText('Roadworthy')).toBeInTheDocument();
			expect(container.querySelector('svg')).toHaveAttribute(
				'aria-hidden',
				'true',
			);
		});

		it('should put the icon after the label at the end', () => {
			render(
				<Badge
					icon={CheckCircleIcon}
					iconPosition="end"
					label="Roadworthy"
				/>,
			);

			const label = screen.getByText('Roadworthy');

			expect(label.previousElementSibling).toBeNull();
			expect(
				label.nextElementSibling?.querySelector('svg'),
			).not.toBeNull();
		});
	});

	describe('ghost look', () => {
		it('should render with an icon without warning', () => {
			const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

			render(
				<Badge
					colour="green"
					icon={CheckCircleIcon}
					label="Roadworthy"
					look="ghost"
				/>,
			);

			expect(screen.getByText('Roadworthy')).toBeInTheDocument();
			expect(warn).not.toHaveBeenCalled();
			warn.mockRestore();
		});

		it('should warn when it has no icon', () => {
			const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

			// @ts-expect-error — the union requires `icon` on a `ghost` badge.
			render(<Badge label="Roadworthy" look="ghost" />);

			expect(warn).toHaveBeenCalledWith(
				expect.stringContaining('`look="ghost"` needs an `icon`'),
			);
			warn.mockRestore();
		});
	});
});
