import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { createPortal } from 'react-dom';
import { describe, expect, it, vi } from 'vitest';

import { SearchBar } from './SearchBar';
import {
	inputWithEndSlotStyle,
	searchBarWithEndSlotStyle,
} from './SearchBar.css';

const barOf = (input: HTMLElement) =>
	input.parentElement?.parentElement as HTMLElement;

describe('<SearchBar />', () => {
	it('should render with placeholder text', () => {
		render(<SearchBar placeholder="Search for items" />);

		const input = screen.getByRole('searchbox');
		expect(input).toBeInTheDocument();
		expect(input).toHaveAttribute('placeholder', 'Search for items');
	});

	it('should call onChange when user types', async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();

		render(<SearchBar placeholder="Search" onChange={onChange} />);

		const input = screen.getByRole('searchbox');
		await user.type(input, 'test query');

		expect(onChange).toHaveBeenCalledWith('test query');
	});

	describe('endSlot', () => {
		it('adds nothing to the bar when the prop is left out', () => {
			render(<SearchBar placeholder="Search" />);

			const bar = barOf(screen.getByRole('searchbox'));

			// the search icon and the field: the markup the bar has always had
			expect(bar.childElementCount).toBe(2);
		});

		it('styles the bar and its input for a slot only when there is one', () => {
			const { rerender } = render(<SearchBar placeholder="Search" />);
			const input = screen.getByRole('searchbox');

			expect(barOf(input)).not.toHaveClass(searchBarWithEndSlotStyle);
			expect(input).not.toHaveClass(inputWithEndSlotStyle);

			rerender(<SearchBar placeholder="Search" endSlot={null} />);

			expect(barOf(input)).toHaveClass(searchBarWithEndSlotStyle);
			expect(input).toHaveClass(inputWithEndSlotStyle);
		});

		it('renders the controls after the input', () => {
			render(
				<SearchBar
					placeholder="Search"
					endSlot={<button type="button">Send</button>}
				/>,
			);

			const input = screen.getByRole('searchbox');
			const control = screen.getByRole('button', { name: 'Send' });

			expect(barOf(input).lastElementChild).toContainElement(control);
			expect(
				input.compareDocumentPosition(control) &
					Node.DOCUMENT_POSITION_FOLLOWING,
			).toBeTruthy();
		});

		it.each([null, false, ''])(
			'keeps the slot in the bar when it is given %j',
			(empty) => {
				render(<SearchBar placeholder="Search" endSlot={empty} />);

				const bar = barOf(screen.getByRole('searchbox'));

				expect(bar.childElementCount).toBe(3);
				expect(bar.lastElementChild).toBeEmptyDOMElement();
			},
		);

		it('leaves focus on a control that is pressed', async () => {
			const user = userEvent.setup();
			const onSend = vi.fn();

			render(
				<SearchBar
					placeholder="Search"
					endSlot={
						<button type="button" onClick={onSend}>
							Send
						</button>
					}
				/>,
			);

			const control = screen.getByRole('button', { name: 'Send' });
			await user.click(control);

			expect(onSend).toHaveBeenCalledTimes(1);
			expect(control).toHaveFocus();
			expect(screen.getByRole('searchbox')).not.toHaveFocus();
		});

		it('leaves focus alone for a press in an overlay a control opened', async () => {
			const user = userEvent.setup();

			render(
				<SearchBar
					placeholder="Search"
					endSlot={
						<>
							<button type="button">Options</button>
							{createPortal(
								<button type="button">Newest first</button>,
								document.body,
							)}
						</>
					}
				/>,
			);

			const option = screen.getByRole('button', { name: 'Newest first' });
			await user.click(option);

			expect(option).toHaveFocus();
			expect(screen.getByRole('searchbox')).not.toHaveFocus();
		});

		it('leaves focus on a control for a press that falls through to the slot', async () => {
			const user = userEvent.setup();

			render(
				<SearchBar
					placeholder="Search"
					endSlot={<button type="button">Send</button>}
				/>,
			);

			const input = screen.getByRole('searchbox');
			const control = screen.getByRole('button', { name: 'Send' });
			await user.click(control);
			await user.click(barOf(input).lastElementChild as HTMLElement);

			expect(control).toHaveFocus();
			expect(input).not.toHaveFocus();
		});

		it('leaves focus on the input for a press on a wrapper in the slot', async () => {
			const user = userEvent.setup();

			render(
				<SearchBar
					placeholder="Search"
					endSlot={
						<div data-testid="wrapper">
							<button type="button">Send</button>
						</div>
					}
				/>,
			);

			const input = screen.getByRole('searchbox');
			await user.click(input);
			await user.click(screen.getByTestId('wrapper'));

			expect(input).toHaveFocus();
		});

		it('leaves focus on the input for a press on a slot with nothing in it', async () => {
			const user = userEvent.setup();

			render(<SearchBar placeholder="Search" endSlot={null} />);

			const input = screen.getByRole('searchbox');
			await user.click(input);
			await user.click(barOf(input).lastElementChild as HTMLElement);

			expect(input).toHaveFocus();
		});

		it.each([null, false, ''])(
			'focuses the input for a press on a slot with nothing in it (%j)',
			async (empty) => {
				const user = userEvent.setup();

				render(<SearchBar placeholder="Search" endSlot={empty} />);

				const input = screen.getByRole('searchbox');
				await user.click(barOf(input).lastElementChild as HTMLElement);

				expect(input).toHaveFocus();
			},
		);

		it('does not focus the input for a press on the empty part of a slot that holds a control', async () => {
			const user = userEvent.setup();

			render(
				<SearchBar
					placeholder="Search"
					endSlot={<button type="button">Send</button>}
				/>,
			);

			const input = screen.getByRole('searchbox');
			await user.click(barOf(input).lastElementChild as HTMLElement);

			expect(input).not.toHaveFocus();
		});

		it('still focuses the input for a press elsewhere in the bar', async () => {
			const user = userEvent.setup();

			render(
				<SearchBar
					placeholder="Search"
					endSlot={<button type="button">Send</button>}
				/>,
			);

			const input = screen.getByRole('searchbox');
			await user.click(barOf(input));

			expect(input).toHaveFocus();
		});
	});
});
