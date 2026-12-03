import { FileCsvIcon } from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState, type ReactNode } from 'react';
import {
	expect,
	fireEvent,
	fn,
	userEvent,
	waitFor,
	within,
} from 'storybook/test';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Field } from '../Field/Field';
import { FlexInline } from '../Flex/FlexInline';
import { FlexStack } from '../Flex/FlexStack';
import { Icon } from '../Icon/Icon';
import { Text } from '../Text/Text';
import { TextInput } from '../TextInput/TextInput';

import { FileDropZone, type FileDropZoneProps } from './FileDropZone';

const GUIDE = `
\`FileDropZone\` is a target for choosing files, by dropping them on it or by
browsing for them.

- **The browse button is the whole keyboard and screen-reader path.** It opens
  the system file picker through a hidden native file input. Dragging is an
  enhancement on top of it, and the zone itself is not a button.
- **It filters by \`accept\` and nothing else.** \`onFiles\` receives the files
  that passed, and an empty array when files arrived and none did, which is
  how a wrong type is reported. Size limits are the caller's to check.
- **Every state is the same box.** Dragging over the zone changes colours and
  swaps the icon in place, nothing that takes up room, and room for a
  two-line error is always reserved.
- **It is as wide as its container.** Give it the width of the form column it
  sits in. Its height comes from its content.
- **No state is told by colour alone.** A drag turns the dashed border solid, a
  rejected drag swaps the icon, and an error leads with an icon.
- **It moves only a little.** The drag states fade in and a valid drag lifts
  the icon. Nothing else animates, and with reduced motion nothing does.
- **It holds no text of its own.** Heading, description, button label and error
  all arrive through props, already translated. Format sizes with
  \`Intl.NumberFormat\` before passing them in.

A drag is shown as rejected only when every \`accept\` token is a MIME type: a
browser reveals the type of a dragged file, but not its name, until it is
dropped. Extensions are checked on the drop.
`;

const ZONE_SELECTOR = '[data-od-component="file-drop-zone"]';
const DRAG_STATE = 'data-drag-state';
const INVALID = 'data-invalid';
const TABBABLE_SELECTOR =
	'a[href], button, input, select, textarea, [tabindex]';

/** How a caller formats a size limit: with `Intl`, never by hand. */
const SIZE_LIMIT = new Intl.NumberFormat('en-AU', {
	style: 'unit',
	unit: 'megabyte',
}).format(10);

const HEADING = 'Drag and drop your fleet list here';
const DESCRIPTION = `CSV or XLSX, up to ${SIZE_LIMIT}`;
const BROWSE_LABEL = 'Browse files';
const ERROR_MESSAGE = 'That file type is not supported. Upload a CSV or XLSX.';
const TOGGLE_DISABLED_LABEL = 'Toggle disabled';

const CSV_TYPE = 'text/csv';
const SPREADSHEET_ACCEPT = ['.csv', CSV_TYPE, '.xlsx'];

const csvFile = (name = 'fleet.csv') =>
	new File(['rego,make'], name, { type: CSV_TYPE });
const pdfFile = () =>
	new File(['%PDF'], 'invoice.pdf', { type: 'application/pdf' });

/**
 * Fires a drag event that holds the given files. Script cannot build the
 * `DataTransfer` of a real drag, so the event carries a stand-in with the
 * three things the drop target reads from one: that it holds files, their
 * types, and the files themselves.
 */
const fireFileDrag = (
	zone: HTMLElement,
	type: 'dragenter' | 'dragleave' | 'drop',
	...files: File[]
) => {
	const event = new DragEvent(type, { bubbles: true, cancelable: true });
	Object.defineProperty(event, 'dataTransfer', {
		value: {
			types: ['Files'],
			items: files.map((file) => ({
				kind: 'file',
				type: file.type,
				getAsFile: () => file,
			})),
			effectAllowed: 'all',
		},
	});
	fireEvent(zone, event);
};

/** The box an element occupies, in a shape `toEqual` can compare. */
const boxOf = (element: Element) => {
	const { x, y, width, height } = element.getBoundingClientRect();
	return { x, y, width, height };
};

/** How many lines an element's text is laid out on. */
const lineCount = (element: Element) => {
	const range = document.createRange();
	range.selectNodeContents(element);
	return range.getClientRects().length;
};

/** Every zone in the canvas: the Chromatic decorator renders one per theme. */
const zonesIn = (canvasElement: HTMLElement) =>
	// eslint-disable-next-line unicorn/prefer-spread -- the build target does not down-level NodeList iteration, so spreading one fails typecheck.
	Array.from(canvasElement.querySelectorAll<HTMLElement>(ZONE_SELECTOR));

const meta = {
	title: 'Forms & Input Fields/File Drop Zone',
	component: FileDropZone,
	tags: ['new'],
	parameters: {
		docs: {
			description: { component: GUIDE },
		},
	},
	// The zone is as wide as its container. A form column is the room it is
	// given on a page, so the stories give it one.
	decorators: [
		(Story) => (
			<Box maxWidth="small">
				<Story />
			</Box>
		),
	],
	args: {
		heading: HEADING,
		description: DESCRIPTION,
		browseLabel: BROWSE_LABEL,
		accept: SPREADSHEET_ACCEPT,
		onFiles: fn(),
	},
	argTypes: {
		className: { table: { disable: true } },
		testId: { table: { disable: true } },
	},
} satisfies Meta<typeof FileDropZone>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The idle zone. Drop a file on it, or use the browse button, which is the
 * path that works without a pointer.
 */
export const Standard: Story = {};

/**
 * With `multiple`, every accepted file is passed to `onFiles`. Without it,
 * only the first one is. The prop changes nothing the zone draws: the copy
 * is the caller's, and should say how many files are welcome.
 */
export const Multiple: Story = {
	args: {
		multiple: true,
		heading: 'Drag and drop your documents here',
		description: `Up to 5 files. CSV or XLSX, ${SIZE_LIMIT} each`,
	},
};

/**
 * The least the zone can hold: a short heading and the browse button. The
 * description is optional, and the zone is sized by its content, so it is
 * shorter without it.
 */
export const MinimalContent: Story = {
	args: {
		heading: 'Upload a file',
		description: undefined,
		browseLabel: 'Browse',
	},
};

/**
 * Focus lands on the browse button, which draws the standard focus ring. The
 * zone is not focusable: it is a group, not a control.
 */
export const Focus: Story = {
	play: async ({ canvasElement }) => {
		await userEvent.tab();
		await expect(
			within(canvasElement).getAllByRole('button', {
				name: BROWSE_LABEL,
			})[0],
		).toHaveFocus();
	},
};

/**
 * While files that could be accepted are dragged over the zone, its border and
 * background change colour. Nothing changes size.
 */
export const DragOverValid: Story = {
	play: async ({ canvasElement }) => {
		for (const zone of zonesIn(canvasElement)) {
			fireFileDrag(zone, 'dragenter', csvFile());
			await waitFor(() =>
				expect(zone).toHaveAttribute(DRAG_STATE, 'valid'),
			);
		}
	},
};

/**
 * A drag that holds nothing acceptable turns the zone to the error colours and
 * swaps the icon, so the state is not carried by colour alone. It can only be
 * known ahead of the drop when every `accept` token is a MIME type.
 */
export const DragOverRejected: Story = {
	args: { accept: [CSV_TYPE] },
	play: async ({ canvasElement }) => {
		for (const zone of zonesIn(canvasElement)) {
			fireFileDrag(zone, 'dragenter', pdfFile());
			await waitFor(() =>
				expect(zone).toHaveAttribute(DRAG_STATE, 'rejected'),
			);
		}
	},
};

/**
 * `isInvalid` shows `errorMessage` in the room reserved for it and marks
 * the zone. It does nothing without a message. The message is announced when
 * it appears and is part of the browse button's description.
 */
export const Invalid: Story = {
	args: { isInvalid: true, errorMessage: ERROR_MESSAGE },
};

/**
 * A new drag outranks a standing error. The error is about the last files, so
 * it fades out while these ones are over the zone, and its room stays.
 */
export const DragOverWhileInvalid: Story = {
	args: { isInvalid: true, errorMessage: ERROR_MESSAGE },
	play: async ({ canvasElement }) => {
		for (const zone of zonesIn(canvasElement)) {
			fireFileDrag(zone, 'dragenter', csvFile());
			await waitFor(() =>
				expect(zone).toHaveAttribute(DRAG_STATE, 'valid'),
			);
			await expect(zone).toHaveAttribute(INVALID);
		}
	},
};

/** The browse button is disabled and the zone accepts no drops. */
export const Disabled: Story = {
	args: { isDisabled: true },
};

const fileSize = new Intl.NumberFormat('en-AU', {
	style: 'unit',
	unit: 'kilobyte',
	maximumFractionDigits: 0,
});

/**
 * A form that owns the files it is given. The zone keeps none: the form lists
 * what arrived, and would report an error the same way.
 */
const ImportForm = ({ onFiles, ...args }: FileDropZoneProps) => {
	const [files, setFiles] = useState<File[]>(() => [
		new File([new Uint8Array(48_128)], 'fleet-list-march.csv', {
			type: CSV_TYPE,
		}),
	]);

	return (
		<FlexStack gap="5">
			<Field label="List name" htmlFor="import-list-name">
				<TextInput
					id="import-list-name"
					name="listName"
					notch={false}
					placeholder="March fleet list"
				/>
			</Field>
			<FlexStack gap="3">
				<FileDropZone
					{...args}
					onFiles={(next) => {
						onFiles(next);
						setFiles(next);
					}}
				/>
				{files.length > 0 ? (
					<FlexStack as="ul" gap="2">
						{files.map((file) => (
							<FlexInline
								key={file.name}
								as="li"
								gap="2"
								justify="center"
							>
								<Icon icon={FileCsvIcon} size="medium" />
								<Text
									color="primary"
									size="3"
									weight="semiBold"
								>
									{file.name}
								</Text>
								<Text color="secondary" size="3">
									{fileSize.format(file.size / 1024)}
								</Text>
							</FlexInline>
						))}
					</FlexStack>
				) : null}
			</FlexStack>
		</FlexStack>
	);
};

/**
 * The zone between the other fields of a form. It holds no files of its own,
 * so the form lists the ones it was given under the zone. The browse button is
 * a secondary action, so it does not compete with the form's own submit
 * button.
 */
export const InAForm: Story = {
	render: (args) => <ImportForm {...args} />,
};

/**
 * Checks that long copy wraps inside the zone in a narrow, phone-width column
 * instead of overflowing it.
 */
const longCopyWraps: Story['play'] = async ({ canvasElement, step }) => {
	await document.fonts.ready;

	const restore = canvasElement.style.inlineSize;
	canvasElement.style.inlineSize = '20rem';

	const [zone] = zonesIn(canvasElement);
	const [button] = within(zone).getAllByRole('button');

	try {
		await step('nothing overflows the zone', async () => {
			await expect(zone.scrollWidth).toBeLessThanOrEqual(
				zone.clientWidth,
			);
			await expect(
				button.getBoundingClientRect().right,
			).toBeLessThanOrEqual(zone.getBoundingClientRect().right);
			await expect(
				button.getBoundingClientRect().left,
			).toBeGreaterThanOrEqual(zone.getBoundingClientRect().left);
		});
	} finally {
		canvasElement.style.inlineSize = restore;
	}
};

/**
 * German compounds are long and unbreakable. The copy wraps, and breaks inside
 * a word only when the word alone is wider than the zone. The error here runs
 * past the two lines kept for it in a narrow column, so the zone grows to
 * hold it.
 */
export const LongCopyGerman: Story = {
	decorators: [
		(Story) => (
			<Box lang="de">
				<Story />
			</Box>
		),
	],
	args: {
		heading:
			'Ziehen Sie Ihre Fahrzeugbestandsliste hierher oder wählen Sie eine Datei aus',
		description:
			'Unterstützte Dateiformate: CSV oder XLSX mit einer maximalen Dateigröße von 10 MB',
		browseLabel: 'Dateien durchsuchen',
		isInvalid: true,
		errorMessage:
			'Dieser Dateityp wird nicht unterstützt. Bitte laden Sie eine CSV- oder XLSX-Datei hoch.',
	},
	play: longCopyWraps,
};

/**
 * Japanese has no spaces between words. The copy is marked as Japanese, as
 * a page in that language is, so a browser that can breaks lines between
 * phrases, and none starts a line with a character that may not start one.
 * The error here runs past the two lines kept for it in a narrow column, so
 * the zone grows to hold it.
 */
export const LongCopyJapanese: Story = {
	decorators: [
		(Story) => (
			<Box lang="ja">
				<Story />
			</Box>
		),
	],
	args: {
		heading:
			'車両リストをここにドラッグ＆ドロップするか、ファイルを選択してください',
		description:
			'対応しているファイル形式はCSVまたはXLSXで、ファイルサイズの上限は10MBです',
		browseLabel: 'ファイルを選択',
		isInvalid: true,
		errorMessage:
			'このファイル形式には対応していません。CSVまたはXLSXファイルをアップロードしてください。',
	},
	play: longCopyWraps,
};

/**
 * Holds the two things a caller owns, the error and the disabled flag, so the
 * play function can drive the zone through every state from the outside.
 */
const StatefulZone = ({
	errorMessage,
	onFiles,
	...args
}: FileDropZoneProps) => {
	const [error, setError] = useState<ReactNode>(null);
	const [isDisabled, setIsDisabled] = useState(false);

	return (
		<FlexStack gap="4">
			<FileDropZone
				{...args}
				isDisabled={isDisabled}
				isInvalid={Boolean(error)}
				errorMessage={error}
				onFiles={(files) => {
					onFiles(files);
					setError(files.length === 0 ? errorMessage : null);
				}}
			/>
			<Button onClick={() => setIsDisabled((value) => !value)}>
				{TOGGLE_DISABLED_LABEL}
			</Button>
		</FlexStack>
	);
};

/**
 * A regression guard for zero layout shift, not a usage example. It records
 * the boxes of the zone and of its browse button, drives the zone through
 * focus, a valid drag, a rejected drag, an error arriving, the error clearing,
 * a two-line error in a narrow column and disabled, and asserts that neither
 * box ever changes.
 */
export const ZeroLayoutShift: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	// a measurement: every state it passes through has its own snapshot story
	parameters: { chromatic: { disableSnapshot: true } },
	args: { accept: [CSV_TYPE], errorMessage: ERROR_MESSAGE },
	render: (args) => <StatefulZone {...args} />,
	play: async ({ canvasElement, step }) => {
		await document.fonts.ready;

		const canvas = within(canvasElement);
		const [zone] = zonesIn(canvasElement);
		const input = zone.querySelector<HTMLInputElement>('input')!;
		const [browse] = within(zone).getAllByRole('button');
		// the zone must not resize, and what is inside it must not move
		const boxes = () => [boxOf(zone), boxOf(browse)];
		const idle = boxes();

		await step('focus on the browse button', async () => {
			await userEvent.tab();
			await expect(browse).toHaveFocus();
			await expect(boxes()).toEqual(idle);
		});

		await step('a valid drag over the zone', async () => {
			fireFileDrag(zone, 'dragenter', csvFile());
			await waitFor(() =>
				expect(zone).toHaveAttribute(DRAG_STATE, 'valid'),
			);
			await expect(boxes()).toEqual(idle);

			fireFileDrag(zone, 'dragleave', csvFile());
			await waitFor(() => expect(zone).not.toHaveAttribute(DRAG_STATE));
			await expect(boxes()).toEqual(idle);
		});

		await step('a rejected drag over the zone', async () => {
			fireFileDrag(zone, 'dragenter', pdfFile());
			await waitFor(() =>
				expect(zone).toHaveAttribute(DRAG_STATE, 'rejected'),
			);
			await expect(boxes()).toEqual(idle);
		});

		await step('the error arriving', async () => {
			fireFileDrag(zone, 'drop', pdfFile());
			await waitFor(() =>
				expect(canvas.getAllByText(ERROR_MESSAGE)[0]).toBeVisible(),
			);
			await expect(zone).toHaveAttribute(INVALID);
			await expect(boxes()).toEqual(idle);
		});

		await step('the error clearing', async () => {
			fireEvent.change(input, { target: { files: [csvFile()] } });
			await waitFor(() => expect(zone).not.toHaveAttribute(INVALID));
			await expect(canvas.queryByText(ERROR_MESSAGE)).toBeNull();
			await expect(boxes()).toEqual(idle);
		});

		await step('a two-line error in a narrow column', async () => {
			const restore = canvasElement.style.inlineSize;
			canvasElement.style.inlineSize = '20rem';

			try {
				const narrow = boxes();

				fireFileDrag(zone, 'dragenter', pdfFile());
				fireFileDrag(zone, 'drop', pdfFile());
				const [message] = await canvas.findAllByText(ERROR_MESSAGE);
				await expect(lineCount(message)).toBe(2);
				await expect(boxes()).toEqual(narrow);

				fireEvent.change(input, { target: { files: [csvFile()] } });
				await waitFor(() => expect(zone).not.toHaveAttribute(INVALID));
				await expect(boxes()).toEqual(narrow);
			} finally {
				canvasElement.style.inlineSize = restore;
			}
		});

		await step('disabled', async () => {
			const [toggle] = canvas.getAllByRole('button', {
				name: TOGGLE_DISABLED_LABEL,
			});
			await userEvent.click(toggle);
			await waitFor(() => expect(browse).toBeDisabled());
			await expect(zone).toHaveAttribute('data-disabled');
			await expect(boxes()).toEqual(idle);
		});
	},
};

/**
 * The full path without a pointer, then the same filter applied to a pick and
 * to a drop.
 */
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

export const InteractionTest: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	// drives behaviour only and draws nothing the Standard story does not
	parameters: { chromatic: { disableSnapshot: true } },
	args: { onFiles: fn() },
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const [zone] = canvas.getAllByRole('group', { name: HEADING });
		const [browse] = within(zone).getAllByRole('button', {
			name: BROWSE_LABEL,
		});
		const input = zone.querySelector<HTMLInputElement>('input')!;

		await step('the browse button is the only tab stop', async () => {
			await userEvent.tab();
			await expect(browse).toHaveFocus();
			await expect(browse).toHaveAccessibleDescription(DESCRIPTION);

			// eslint-disable-next-line unicorn/prefer-spread -- the build target does not down-level NodeList iteration, so spreading one fails typecheck.
			const tabStops = Array.from(
				zone.querySelectorAll<HTMLElement>(TABBABLE_SELECTOR),
			).filter((element) => element.tabIndex >= 0);
			await expect(tabStops).toEqual([browse]);
			await expect(input).toHaveAttribute('aria-hidden', 'true');
		});

		await step('Enter on the button opens the file picker', async () => {
			let opened = false;
			// cancelling the click keeps a real system dialog from opening
			input.addEventListener(
				'click',
				(event) => {
					opened = true;
					event.preventDefault();
				},
				{ once: true },
			);

			await userEvent.keyboard('{Enter}');
			await expect(opened).toBe(true);
		});

		await step('picked files are filtered by accept', async () => {
			const csv = csvFile();
			fireEvent.change(input, { target: { files: [pdfFile(), csv] } });

			await waitFor(() => expect(args.onFiles).toHaveBeenCalledTimes(1));
			// `toEqual` treats any two files as equal, so match by name
			await expect(args.onFiles).toHaveBeenLastCalledWith([
				expect.objectContaining({ name: csv.name }),
			]);
		});

		await step('dropped files are filtered the same way', async () => {
			const csv = csvFile('second.csv');
			fireFileDrag(zone, 'dragenter', pdfFile(), csv);
			await waitFor(() =>
				expect(zone).toHaveAttribute(DRAG_STATE, 'valid'),
			);

			fireFileDrag(zone, 'drop', pdfFile(), csv);
			await waitFor(() => expect(args.onFiles).toHaveBeenCalledTimes(2));
			await expect(args.onFiles).toHaveBeenLastCalledWith([
				expect.objectContaining({ name: csv.name }),
			]);
			await expect(zone).not.toHaveAttribute(DRAG_STATE);
		});

		await step('a drop with nothing acceptable reports none', async () => {
			fireFileDrag(zone, 'dragenter', pdfFile());
			fireFileDrag(zone, 'drop', pdfFile());

			await waitFor(() => expect(args.onFiles).toHaveBeenCalledTimes(3));
			await expect(args.onFiles).toHaveBeenLastCalledWith([]);
		});

		await step('the badge takes its drag colours as it lifts', async () => {
			const reduced = globalThis.matchMedia(REDUCED_MOTION).matches;
			fireFileDrag(zone, 'dragenter', csvFile());
			await waitFor(() =>
				expect(zone).toHaveAttribute(DRAG_STATE, 'valid'),
			);
			// The round badge is the one box that changes colour; the browse
			// button only finishes its own press.
			const badgeFades = zone
				.getAnimations({ subtree: true })
				.filter(
					(animation) =>
						animation instanceof CSSTransition &&
						animation.transitionProperty === 'background-color' &&
						(animation.effect as KeyframeEffect).target !== browse,
				);
			await expect(badgeFades).toHaveLength(reduced ? 0 : 1);
			fireFileDrag(zone, 'dragleave', csvFile());
			await waitFor(() => expect(zone).not.toHaveAttribute(DRAG_STATE));
			await Promise.all(
				zone
					.getAnimations({ subtree: true })
					.map(({ finished }) => finished),
			);
		});
	},
};
