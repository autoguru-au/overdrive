import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import { ActivityBadge, type ActivityBadgeStatus } from './ActivityBadge';

const ROOT = '[data-od-component="activity-badge"]';

const STATUSES: ActivityBadgeStatus[] = ['active', 'pending', 'inactive'];

const badgeIn = (container: HTMLElement) =>
	container.querySelector<HTMLElement>(ROOT);

describe('<ActivityBadge />', () => {
	it('should render the label', () => {
		render(<ActivityBadge label="Active" status="active" />);

		expect(screen.getByText('Active')).toBeInTheDocument();
	});

	it('should read the aria-label in place of the label', () => {
		render(
			<ActivityBadge
				aria-label="Pending: awaiting approval"
				label="Pending"
				status="pending"
			/>,
		);

		expect(
			screen.getByRole('img', { name: 'Pending: awaiting approval' }),
		).toBeInTheDocument();
		expect(screen.getByText('Pending')).toHaveAttribute(
			'aria-hidden',
			'true',
		);
	});

	it('should hide the dot from assistive technology when labelled', () => {
		const { container } = render(
			<ActivityBadge label="Active" status="active" />,
		);

		expect(screen.queryByRole('img')).not.toBeInTheDocument();
		expect(badgeIn(container)?.firstElementChild).toHaveAttribute(
			'aria-hidden',
			'true',
		);
	});

	it('should render the detail after the label', () => {
		render(
			<ActivityBadge
				detail="2 minutes ago"
				label="Active"
				status="active"
			/>,
		);

		expect(screen.getByText('2 minutes ago')).toBeInTheDocument();
	});

	it.each(STATUSES)(
		'should mirror the %s status in data-status',
		(status) => {
			const { container } = render(
				<ActivityBadge label={status} status={status} />,
			);

			expect(badgeIn(container)).toHaveAttribute('data-status', status);
		},
	);

	it('should pass testId and className to the root element', () => {
		const { container } = render(
			<ActivityBadge
				className="custom-class"
				label="Active"
				status="active"
				testId="activity-badge-test"
			/>,
		);

		const badge = badgeIn(container);

		expect(badge).toHaveAttribute('data-testid', 'activity-badge-test');
		expect(badge).toHaveClass('custom-class');
	});
});
