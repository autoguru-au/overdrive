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

	it('should hide the dot from assistive technology', () => {
		const { container } = render(
			<ActivityBadge label="Active" status="active" />,
		);

		expect(screen.queryByRole('img')).not.toBeInTheDocument();
		expect(badgeIn(container)?.firstElementChild).toHaveAttribute(
			'aria-hidden',
			'true',
		);
	});

	it('should draw nothing, not a bare dot, when the label is empty', () => {
		const { container } = render(
			<ActivityBadge detail="2 minutes ago" label="" status="active" />,
		);

		expect(badgeIn(container)).not.toBeInTheDocument();
		expect(screen.queryByText('2 minutes ago')).not.toBeInTheDocument();
	});

	it('should render the detail after the label', () => {
		render(
			<ActivityBadge
				detail="2 minutes ago"
				label="Active"
				status="active"
			/>,
		);

		const label = screen.getByText('Active');
		const detail = screen.getByText('2 minutes ago');

		expect(
			label.compareDocumentPosition(detail) &
				Node.DOCUMENT_POSITION_FOLLOWING,
		).toBeTruthy();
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
