import { render, within } from '@testing-library/react';
import * as React from 'react';

import { StepProgress } from './StepProgress';
import * as styles from './StepProgress.css';
import { StepProgressItem } from './StepProgressItem';

const STEPS = ['One', 'Two', 'Three'];
const COMPLETED = 'Completed';
const CONNECTOR = '[data-od-component="step-progress-connector"]';
const CURRENT = '[aria-current="step"]';
const TICKED = '[data-completed]';
const ITEM = '[data-od-component="step-progress-item"]';

describe('<StepProgress />', () => {
	it('should not throw', () =>
		expect(() =>
			render(<StepProgress steps={STEPS} activeStep={1} />),
		).not.toThrow());

	it('should match snapshot', () => {
		expect(
			render(<StepProgress steps={STEPS} activeStep={2} />).container
				.firstChild,
		).toMatchSnapshot();
	});

	it('should mark only the active step as current', () => {
		const { container } = render(
			<StepProgress steps={STEPS} activeStep={2} />,
		);
		const current = container.querySelectorAll(CURRENT);

		expect(current).toHaveLength(1);
		expect(current[0]).toHaveTextContent('Two');
	});

	it('should draw one connector fewer than it has steps', () => {
		const { container } = render(
			<StepProgress steps={STEPS} activeStep={1} />,
		);

		expect(container.querySelectorAll(CONNECTOR)).toHaveLength(
			STEPS.length - 1,
		);
	});

	it('should keep hidden labels in the accessibility tree', () => {
		const { getByText } = render(
			<StepProgress steps={STEPS} activeStep={1} hideLabels />,
		);

		expect(getByText('Two')).toBeInTheDocument();
	});
});

describe('<StepProgress completedIndicator="tick" />', () => {
	const renderTicks = (
		props: Partial<React.ComponentProps<typeof StepProgress>> = {},
	) =>
		render(
			<StepProgress
				steps={STEPS}
				activeStep={2}
				completedIndicator="tick"
				completedLabel={COMPLETED}
				{...props}
			/>,
		);

	it('should swap the number for the completed label on steps behind the active one only', () => {
		const [first, second, third] = renderTicks().getAllByRole('listitem');

		expect(first).toHaveTextContent(`${COMPLETED}One`);
		expect(first).not.toHaveTextContent('1');
		expect(second).toHaveTextContent('2Two');
		expect(third).toHaveTextContent('3Three');
	});

	it('should hide the tick itself from assistive technology', () => {
		const [first] = renderTicks().getAllByRole('listitem');

		const tick = first.querySelector(`${ITEM} svg`);

		expect(tick).not.toBeNull();
		expect(tick).toHaveAttribute('aria-hidden', 'true');
	});

	it('should keep every number unless the tick is asked for', () => {
		const { container, queryByText } = renderTicks({
			completedIndicator: undefined,
		});

		expect(queryByText(COMPLETED)).toBeNull();
		expect(container.querySelector(TICKED)).toBeNull();
		expect(container).toHaveTextContent('1One');
	});

	it('should tick every step, with none current, one past the last step', () => {
		const { container, getAllByText } = renderTicks({
			activeStep: STEPS.length + 1,
		});

		expect(getAllByText(COMPLETED)).toHaveLength(STEPS.length);
		expect(container.querySelector(CURRENT)).toBeNull();
	});

	it('should warn on the first render when the completed label is missing', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

		renderTicks({ activeStep: 1, completedLabel: undefined });

		expect(warn).toHaveBeenCalledWith(
			expect.stringContaining('completedIndicator="tick"'),
			expect.anything(),
		);
		warn.mockRestore();
	});

	it('should leave the stages variant as it is', () => {
		const { container, queryByText } = renderTicks({ variant: 'stages' });

		expect(queryByText(COMPLETED)).toBeNull();
		expect(container.querySelector(TICKED)).toBeNull();
	});
});

describe('<StepProgress groupLabels />', () => {
	const FIRST_GROUP = 'First group';
	const GROUPS = { 1: FIRST_GROUP, 3: 'Second group' };

	it('should put each heading inside the list item of the step it sits above', () => {
		const items = render(
			<StepProgress
				steps={STEPS}
				activeStep={1}
				layout="vertical"
				groupLabels={GROUPS}
			/>,
		).getAllByRole('listitem');

		expect(items).toHaveLength(STEPS.length);
		expect(items[0]).toHaveTextContent('First group1One');
		expect(within(items[1]).queryByText(/group/)).toBeNull();
		expect(items[2]).toHaveTextContent('Second group3Three');
	});

	it('should leave out the connector into a step that starts a group', () => {
		const items = render(
			<StepProgress
				steps={STEPS}
				activeStep={1}
				layout="vertical"
				groupLabels={GROUPS}
			/>,
		).getAllByRole('listitem');

		expect(items[0].querySelectorAll(CONNECTOR)).toHaveLength(1);
		expect(items[1].querySelectorAll(CONNECTOR)).toHaveLength(0);
	});

	it('should not draw them in the horizontal layout or the stages variant', () => {
		const horizontal = render(
			<StepProgress steps={STEPS} activeStep={1} groupLabels={GROUPS} />,
		);

		expect(horizontal.queryByText(/group/)).toBeNull();
		expect(horizontal.container.querySelectorAll(CONNECTOR)).toHaveLength(
			STEPS.length - 1,
		);
		horizontal.unmount();

		const stages = render(
			<StepProgress
				variant="stages"
				steps={STEPS}
				activeStep={1}
				groupLabels={GROUPS}
			/>,
		);

		expect(stages.queryByText(/group/)).toBeNull();
	});

	it('should stay drawn when the step labels are hidden', () => {
		const { getByText } = render(
			<StepProgress
				steps={STEPS}
				activeStep={1}
				layout="vertical"
				groupLabels={GROUPS}
				hideLabels
			/>,
		);

		expect(getByText(FIRST_GROUP).tagName).toBe('SPAN');
		expect(
			getByText(FIRST_GROUP).closest(
				'[data-od-component="visually-hidden"]',
			),
		).toBeNull();
	});

	it('should be text, not a heading, unless a level is given', () => {
		const { getByText, queryAllByRole } = render(
			<StepProgress
				steps={STEPS}
				activeStep={1}
				layout="vertical"
				groupLabels={GROUPS}
			/>,
		);

		expect(queryAllByRole('heading')).toHaveLength(0);
		expect(getByText(FIRST_GROUP).tagName).toBe('SPAN');
	});

	it('should make each one a heading at the level given', () => {
		const items = render(
			<StepProgress
				steps={STEPS}
				activeStep={1}
				layout="vertical"
				groupLabels={GROUPS}
				groupLabelLevel="h3"
			/>,
		).getAllByRole('listitem');

		const first = within(items[0]).getByRole('heading', { level: 3 });
		const second = within(items[2]).getByRole('heading', { level: 3 });

		expect(first).toHaveTextContent(FIRST_GROUP);
		expect(second).toHaveTextContent('Second group');
	});

	it('should treat an empty label as no group', () => {
		const { container } = render(
			<StepProgress
				steps={STEPS}
				activeStep={1}
				layout="vertical"
				groupLabels={{ 2: '', 3: null }}
			/>,
		);

		expect(container.querySelectorAll(CONNECTOR)).toHaveLength(
			STEPS.length - 1,
		);
	});

	it('should treat true and false as no group', () => {
		const { container } = render(
			<StepProgress
				steps={STEPS}
				activeStep={1}
				layout="vertical"
				groupLabels={{ 2: true, 3: false }}
			/>,
		);

		expect(container.querySelectorAll(CONNECTOR)).toHaveLength(
			STEPS.length - 1,
		);
	});

	it('should draw a label of 0, which is content', () => {
		const items = render(
			<StepProgress
				steps={STEPS}
				activeStep={1}
				layout="vertical"
				groupLabels={{ 2: 0 }}
			/>,
		).getAllByRole('listitem');

		expect(items[1]).toHaveTextContent('02Two');
		expect(items[0].querySelectorAll(CONNECTOR)).toHaveLength(0);
	});

	it('should ignore a key with no matching step', () => {
		const { container, queryByText } = render(
			<StepProgress
				steps={STEPS}
				activeStep={1}
				layout="vertical"
				groupLabels={{ 0: 'Before', 9: 'After' }}
			/>,
		);

		expect(queryByText('Before')).toBeNull();
		expect(queryByText('After')).toBeNull();
		expect(container.querySelectorAll(CONNECTOR)).toHaveLength(
			STEPS.length - 1,
		);
	});
});

describe('<StepProgress variant="stages" />', () => {
	const renderStages = (activeStep: number) =>
		render(
			<StepProgress
				variant="stages"
				steps={STEPS}
				activeStep={activeStep}
			/>,
		);

	it('should match the stages snapshot', () => {
		expect(renderStages(2).container.firstChild).toMatchSnapshot();
	});

	it('should mark only the active stage as current', () => {
		const { container } = renderStages(2);
		const current = container.querySelectorAll(CURRENT);

		expect(current).toHaveLength(1);
		expect(current[0]).toHaveTextContent('Two');
	});

	it('should draw one connector fewer than it has stages', () => {
		const { container } = renderStages(1);

		expect(container.querySelectorAll(CONNECTOR)).toHaveLength(
			STEPS.length - 1,
		);
	});
});

describe('<StepProgressItem />', () => {
	it('should not throw', () =>
		expect(() =>
			render(<StepProgressItem number={1} label="One" />),
		).not.toThrow());

	it('should show the tick and its label when completed', () => {
		const { container } = render(
			<StepProgressItem
				number={1}
				label="One"
				completed
				completedLabel={COMPLETED}
			/>,
		);

		expect(container.querySelector(ITEM)).toHaveAttribute('data-completed');
		expect(container).toHaveTextContent(`${COMPLETED}One`);
	});

	it('should not animate a tick the step is first drawn with', () => {
		const { container } = render(
			<StepProgressItem
				number={1}
				label="One"
				completed
				completedLabel={COMPLETED}
			/>,
		);

		expect(container.querySelector('svg')).not.toBeNull();
		expect(
			container.querySelectorAll(`.${styles.tickEntering}`),
		).toHaveLength(0);
	});

	it('should animate a tick that takes the place of a number, each time it does', () => {
		const item = (completed: boolean) => (
			<StepProgressItem
				number={1}
				label="One"
				completed={completed}
				completedLabel={COMPLETED}
			/>
		);
		const { container, rerender } = render(item(false));
		const entering = () =>
			container.querySelectorAll(`.${styles.tickEntering}`);

		rerender(item(true));
		expect(entering()).toHaveLength(1);
		expect(entering()[0].querySelector('svg')).not.toBeNull();

		rerender(item(false));
		expect(container.querySelector('svg')).toBeNull();

		rerender(item(true));
		expect(entering()).toHaveLength(1);
	});

	it('should take the on-dark completed look only when completed on a dark surface', () => {
		const item = (onDark: boolean, completed: boolean) => (
			<StepProgressItem
				number={1}
				label="One"
				completed={completed}
				completedLabel={COMPLETED}
				onDark={onDark}
			/>
		);
		const { container, rerender } = render(item(true, true));
		const onDarkCircles = () =>
			container.querySelectorAll(`.${styles.circleCompletedOnDark}`);

		expect(onDarkCircles()).toHaveLength(1);

		rerender(item(false, true));
		expect(onDarkCircles()).toHaveLength(0);

		rerender(item(true, false));
		expect(onDarkCircles()).toHaveLength(0);
	});

	it('should warn when a ticked step has no completed label', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

		render(<StepProgressItem number={1} label="One" completed />);

		expect(warn).toHaveBeenCalledWith(
			expect.stringContaining('completedLabel'),
			expect.anything(),
		);
		warn.mockRestore();
	});

	it('should keep the number of the selected step even when completed', () => {
		const { container, queryByText } = render(
			<StepProgressItem
				number={1}
				label="One"
				selected
				completed
				completedLabel={COMPLETED}
			/>,
		);

		expect(queryByText(COMPLETED)).toBeNull();
		expect(container.querySelector(TICKED)).toBeNull();
		expect(container).toHaveTextContent('1One');
	});

	it('should match snapshot', () => {
		expect(
			render(<StepProgressItem number={1} label="One" selected />)
				.container.firstChild,
		).toMatchSnapshot();
	});
});
