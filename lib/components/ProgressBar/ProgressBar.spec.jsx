import { render } from '@testing-library/react';
import * as React from 'react';

import { ProgressBar } from './ProgressBar';

describe('<ProgressBar />', () => {
	it('should not throw', () => {
		expect(() => render(<ProgressBar value={0.1} />)).not.toThrow();
	});

	it('should match the snapshot', () => {
		expect(
			render(<ProgressBar value={0.5} />).container.firstChild,
		).toMatchSnapshot();
	});

	it('has no role or value attributes without a label', () => {
		const bar = render(<ProgressBar value={0.5} />).container.firstChild;
		expect(bar).not.toHaveAttribute('role');
		expect(bar).not.toHaveAttribute('aria-valuenow');
	});

	it('is a progressbar with its value as a whole percent when given aria-label', () => {
		const { getByRole } = render(
			<ProgressBar value={0.426} aria-label="Upload progress" />,
		);
		const bar = getByRole('progressbar', { name: 'Upload progress' });
		expect(bar).toHaveAttribute('aria-valuemin', '0');
		expect(bar).toHaveAttribute('aria-valuemax', '100');
		expect(bar).toHaveAttribute('aria-valuenow', '43');
	});

	it('is a progressbar named by aria-labelledby, with the value clamped', () => {
		const { getByRole } = render(
			<>
				<span id="invoices-label">Invoices processed</span>
				<ProgressBar value={15} aria-labelledby="invoices-label" />
			</>,
		);
		expect(
			getByRole('progressbar', { name: 'Invoices processed' }),
		).toHaveAttribute('aria-valuenow', '100');
	});

	it('reports NaN as 0', () => {
		const { getByRole } = render(
			<ProgressBar value={Number.NaN} aria-label="Size unknown" />,
		);
		expect(getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
	});
});
