import {
	act,
	fireEvent,
	render,
	screen,
	waitFor,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { useDrag } from 'react-aria';
import { describe, expect, it, vi } from 'vitest';

import { FileDropZone, type FileDropZoneProps } from './FileDropZone';

const HEADING = 'Drop your fleet list here';
const DESCRIPTION = 'CSV, up to 10 MB';
const BROWSE = 'Browse files';
const ERROR = 'That file type is not supported.';
const TEXT_TYPE = 'text/plain';
const SOURCE = 'Drag me';
const DRAG_STATE = 'data-drag-state';
const INVALID = 'data-invalid';
const LIVE_REGION = '[aria-live="polite"]';

const file = (name: string, type = '') => new File(['x'], name, { type });

/**
 * Matchers for the given files by name. `toEqual` treats any two `File`s
 * as equal, so comparing the files themselves checks only how many there are.
 */
const named = (...files: File[]) =>
	files.map(({ name }) => expect.objectContaining({ name }));

const csv = file('fleet.csv', 'text/csv');
const upperCaseCsv = file('FLEET.CSV');
const png = file('photo.png', 'image/png');
const pdf = file('invoice.pdf', 'application/pdf');
const text = file('notes.txt', TEXT_TYPE);

/** The event init of a drag holding the given files. */
const fileDrag = (...files: File[]) => ({
	dataTransfer: {
		types: ['Files'],
		items: files.map((item) => ({
			kind: 'file',
			type: item.type,
			getAsFile: () => item,
		})),
		effectAllowed: 'all',
	},
});

/** A dragged folder: a file item whose entry is a directory. */
const folderDrag = {
	dataTransfer: {
		types: ['Files'],
		items: [
			{
				kind: 'file',
				type: '',
				webkitGetAsEntry: () => ({
					isFile: false,
					isDirectory: true,
					name: 'fleet',
				}),
			},
		],
		effectAllowed: 'all',
	},
};

const textDrag = {
	dataTransfer: {
		types: [TEXT_TYPE],
		items: [{ kind: 'string', type: TEXT_TYPE }],
		getData: () => 'dragged text',
		effectAllowed: 'all',
	},
};

/** Something else on the page that can be dragged from the keyboard. */
const KeyboardDragSource = () => {
	const { dragProps } = useDrag({
		getItems: () => [{ [TEXT_TYPE]: 'dragged text' }],
	});

	return (
		<button type="button" {...dragProps}>
			{SOURCE}
		</button>
	);
};

/** Long enough for a dropped file to be read and reported, had it been. */
const settle = () => new Promise((resolve) => setTimeout(resolve, 0));

const setup = (props: Partial<FileDropZoneProps> = {}) => {
	const onFiles = vi.fn();
	const element = (overrides: Partial<FileDropZoneProps> = {}) => (
		<FileDropZone
			heading={HEADING}
			browseLabel={BROWSE}
			onFiles={onFiles}
			{...props}
			{...overrides}
		/>
	);
	const view = render(element());
	const zone = screen.getByRole('group', { name: HEADING });
	const input =
		view.container.querySelector<HTMLInputElement>('input[type="file"]')!;
	const browse = screen.getByRole('button', { name: BROWSE });
	const pick = (...files: File[]) =>
		fireEvent.change(input, { target: { files } });
	/** A whole drag: over the zone, then released on it. */
	const drop = (drag: object) => {
		fireEvent.dragEnter(zone, drag);
		return fireEvent.drop(zone, drag);
	};
	const update = (overrides: Partial<FileDropZoneProps>) =>
		view.rerender(element(overrides));

	return { ...view, onFiles, zone, input, browse, pick, drop, update };
};

describe('<FileDropZone />', () => {
	it('opens the hidden file input from the browse button', async () => {
		const { input, browse } = setup({
			accept: ['.CSV', ' text/csv '],
			description: DESCRIPTION,
		});
		const click = vi.spyOn(input, 'click');

		expect(input).toHaveAttribute('tabindex', '-1');
		expect(input).toHaveAttribute('aria-hidden', 'true');
		expect(input).toHaveAttribute('accept', '.csv,text/csv');
		expect(input).not.toHaveAttribute('multiple');
		expect(browse).toHaveAccessibleDescription(DESCRIPTION);

		await userEvent.click(browse);

		expect(click).toHaveBeenCalledTimes(1);
	});

	it('passes className and testId to the root', () => {
		const { zone } = setup({ className: 'custom', testId: 'upload' });

		expect(zone).toHaveClass('custom');
		expect(zone).toHaveAttribute('data-testid', 'upload');
		expect(zone).toHaveAttribute('data-od-component', 'file-drop-zone');
	});

	describe('accept', () => {
		it('filters picked files by extension, MIME type and wildcard', () => {
			const { onFiles, pick } = setup({
				accept: ['.csv', 'image/*', 'application/pdf'],
				multiple: true,
			});

			pick(upperCaseCsv, png, pdf, text);

			expect(onFiles).toHaveBeenLastCalledWith(
				named(upperCaseCsv, png, pdf),
			);
		});

		it('reports an empty array when no picked file is accepted', () => {
			const { onFiles, pick } = setup({ accept: ['.csv'] });

			pick(pdf, text);

			expect(onFiles).toHaveBeenLastCalledWith([]);
		});

		it('passes every file when accept is not set', () => {
			const { onFiles, pick } = setup({ multiple: true });

			pick(csv, text);

			expect(onFiles).toHaveBeenLastCalledWith(named(csv, text));
		});

		it('applies the same filter to dropped files', async () => {
			const { onFiles, drop } = setup({
				accept: ['.csv'],
				multiple: true,
			});

			drop(fileDrag(pdf, csv));
			await waitFor(() =>
				expect(onFiles).toHaveBeenLastCalledWith(named(csv)),
			);

			drop(fileDrag(pdf));
			await waitFor(() => expect(onFiles).toHaveBeenLastCalledWith([]));
			expect(onFiles).toHaveBeenCalledTimes(2);
		});

		it('does not report a cancelled pick', () => {
			const { onFiles, pick } = setup({ accept: ['.csv'] });

			pick();

			expect(onFiles).not.toHaveBeenCalled();
		});

		it('does not report a drop that holds no files', async () => {
			const { onFiles, zone, drop } = setup({ accept: ['.csv'] });

			drop(folderDrag);
			drop(textDrag);
			// released without ever being dragged over the zone
			fireEvent.drop(zone, fileDrag(csv));
			await settle();

			expect(onFiles).not.toHaveBeenCalled();
		});
	});

	describe('multiple', () => {
		it('passes only the first accepted file unless it is set', () => {
			const single = setup({ accept: ['.csv', TEXT_TYPE] });
			expect(single.input).not.toHaveAttribute('multiple');
			single.pick(pdf, text, csv);
			expect(single.onFiles).toHaveBeenLastCalledWith(named(text));
			single.unmount();

			const many = setup({ accept: ['.csv', TEXT_TYPE], multiple: true });
			expect(many.input).toHaveAttribute('multiple');
			many.pick(pdf, text, csv);
			expect(many.onFiles).toHaveBeenLastCalledWith(named(text, csv));
		});

		it('does the same for dropped files', async () => {
			const single = setup({ accept: ['.csv', TEXT_TYPE] });
			single.drop(fileDrag(pdf, text, csv));
			await waitFor(() =>
				expect(single.onFiles).toHaveBeenLastCalledWith(named(text)),
			);
			single.unmount();

			const many = setup({ accept: ['.csv', TEXT_TYPE], multiple: true });
			many.drop(fileDrag(pdf, text, csv));
			await waitFor(() =>
				expect(many.onFiles).toHaveBeenLastCalledWith(named(text, csv)),
			);
		});
	});

	describe('drag state', () => {
		it('shows a file drag as valid or rejected and ignores other drags', () => {
			const { zone } = setup({ accept: ['image/*', 'text/csv'] });

			fireEvent.dragEnter(zone, fileDrag(png));
			expect(zone).toHaveAttribute(DRAG_STATE, 'valid');
			fireEvent.dragLeave(zone, fileDrag(png));
			expect(zone).not.toHaveAttribute(DRAG_STATE);

			fireEvent.dragEnter(zone, fileDrag(pdf));
			expect(zone).toHaveAttribute(DRAG_STATE, 'rejected');
			fireEvent.dragLeave(zone, fileDrag(pdf));
			expect(zone).not.toHaveAttribute(DRAG_STATE);

			fireEvent.dragEnter(zone, textDrag);
			expect(zone).not.toHaveAttribute(DRAG_STATE);
		});

		it('never rules a drag out on an extension, which is unknown until the drop', () => {
			const { zone } = setup({ accept: ['.csv'] });

			fireEvent.dragEnter(zone, fileDrag(pdf));

			expect(zone).toHaveAttribute(DRAG_STATE, 'valid');
		});

		it('clears once the files are dropped', async () => {
			const { onFiles, zone, drop } = setup();

			fireEvent.dragEnter(zone, fileDrag(csv));
			expect(zone).toHaveAttribute(DRAG_STATE, 'valid');

			drop(fileDrag(csv));
			expect(zone).not.toHaveAttribute(DRAG_STATE);
			await waitFor(() =>
				expect(onFiles).toHaveBeenLastCalledWith(named(csv)),
			);
		});

		it('refuses a move, and takes the files again once copy is allowed', async () => {
			const { onFiles, zone, drop } = setup();
			// a modifier key held part-way through the drag
			const moveOnly = {
				dataTransfer: {
					...fileDrag(csv).dataTransfer,
					effectAllowed: 'move',
				},
			};

			fireEvent.dragEnter(zone, fileDrag(csv));
			expect(zone).toHaveAttribute(DRAG_STATE, 'valid');

			fireEvent.dragOver(zone, moveOnly);
			expect(zone).not.toHaveAttribute(DRAG_STATE);

			fireEvent.dragOver(zone, fileDrag(csv));
			expect(zone).toHaveAttribute(DRAG_STATE, 'valid');

			drop(fileDrag(csv));
			await waitFor(() =>
				expect(onFiles).toHaveBeenLastCalledWith(named(csv)),
			);
		});

		it('is no target for a keyboard drag that follows a file drag', async () => {
			const { zone } = setup();
			render(<KeyboardDragSource />);
			const source = screen.getByRole('button', { name: SOURCE });

			fireEvent.dragEnter(zone, fileDrag(csv));
			fireEvent.dragLeave(zone, fileDrag(csv));

			source.focus();
			await userEvent.keyboard('{Enter}');
			try {
				// the drag session picks its drop targets on the next frame
				await act(
					() =>
						new Promise((resolve) =>
							requestAnimationFrame(resolve),
						),
				);

				expect(zone).not.toHaveAttribute(DRAG_STATE);
			} finally {
				// ends the drag session, which would outlive this test
				fireEvent.keyDown(document.body, { key: 'Escape' });
			}
		});

		it('never rules out a file whose type the browser withholds', () => {
			const { zone } = setup({ accept: ['text/csv'] });
			// Firefox, until the file is dropped
			const withheld = file('fleet.csv', 'application/x-moz-file');

			fireEvent.dragEnter(zone, fileDrag(withheld));

			expect(zone).toHaveAttribute(DRAG_STATE, 'valid');
		});
	});

	describe('disabled', () => {
		it('takes no files', async () => {
			const { onFiles, zone, input, browse, drop } = setup({
				isDisabled: true,
			});

			expect(browse).toBeDisabled();
			expect(input).toBeDisabled();
			expect(zone).toHaveAttribute('data-disabled');

			fireEvent.dragEnter(zone, fileDrag(csv));
			expect(zone).not.toHaveAttribute(DRAG_STATE);

			drop(fileDrag(csv));
			await settle();
			expect(onFiles).not.toHaveBeenCalled();
		});

		it('cancels a file dragged over it or dropped on it', () => {
			const { zone, drop } = setup({ isDisabled: true });
			const drag = fileDrag(csv);

			// `fireEvent` returns false when the event was cancelled
			expect(fireEvent.dragEnter(zone, drag)).toBe(false);
			expect(fireEvent.dragOver(zone, drag)).toBe(false);
			expect(drop(drag)).toBe(false);
		});

		it('drops the drag state when disabled part-way through a drag', async () => {
			const { onFiles, zone, update } = setup();

			fireEvent.dragEnter(zone, fileDrag(csv));
			expect(zone).toHaveAttribute(DRAG_STATE, 'valid');

			update({ isDisabled: true });
			expect(zone).not.toHaveAttribute(DRAG_STATE);

			fireEvent.drop(zone, fileDrag(csv));
			await settle();
			expect(onFiles).not.toHaveBeenCalled();

			update({ isDisabled: false });
			expect(zone).not.toHaveAttribute(DRAG_STATE);
		});
	});

	describe('invalid', () => {
		it('keeps the error line mounted and fills it only while invalid', () => {
			const { container, zone, browse, update } = setup({
				description: DESCRIPTION,
				errorMessage: ERROR,
			});
			const liveRegion = container.querySelector(LIVE_REGION);

			expect(liveRegion).toBeInTheDocument();
			expect(liveRegion).toBeEmptyDOMElement();
			expect(zone).not.toHaveAttribute(INVALID);
			expect(browse).toHaveAccessibleDescription(DESCRIPTION);

			update({ isInvalid: true });

			expect(liveRegion).toHaveTextContent(ERROR);
			expect(zone).toHaveAttribute(INVALID);
			expect(browse).toHaveAccessibleDescription(
				`${DESCRIPTION} ${ERROR}`,
			);
		});

		it('shows no error state without a message', () => {
			const { container, zone, browse } = setup({
				description: DESCRIPTION,
				isInvalid: true,
			});

			expect(zone).not.toHaveAttribute(INVALID);
			expect(container.querySelector(LIVE_REGION)).toBeEmptyDOMElement();
			expect(browse).toHaveAccessibleDescription(DESCRIPTION);
		});

		it('shows no error state while disabled, and shows it again once enabled', () => {
			const { container, zone, browse, update } = setup({
				description: DESCRIPTION,
				errorMessage: ERROR,
				isInvalid: true,
				isDisabled: true,
			});
			const liveRegion = container.querySelector(LIVE_REGION);

			expect(zone).not.toHaveAttribute(INVALID);
			expect(liveRegion).toBeEmptyDOMElement();
			expect(browse).toHaveAccessibleDescription(DESCRIPTION);

			update({ isDisabled: false });

			expect(zone).toHaveAttribute(INVALID);
			expect(liveRegion).toHaveTextContent(ERROR);
		});
	});
});
