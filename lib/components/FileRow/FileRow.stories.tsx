import {
	ArrowClockwiseIcon,
	FileCsvIcon,
	FilePdfIcon,
	FileXlsIcon,
	XIcon,
} from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, fn, within } from 'storybook/test';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

import { FileRow, type FileRowProps } from './FileRow';

const GUIDE = `
\`FileRow\` is one file in an upload list: its type icon, name and size, where
it is up to, and the actions the user can take on it.

> ⚠️ **It is presentational.** The caller owns the upload, the status and every
> word on screen. Nothing in it needs translating, and nothing in it uploads.

**It stays put.** The row is the same height in all five statuses. The status
text and the progress bar share one cell and only one is shown at a time —
the bar while the file is \`uploading\` or \`processing\` and \`progress\` is
known, the text otherwise. The action slot keeps its width whether it holds two
buttons, one or none. A list of these does not move as its files progress.

**Copy.** Pass \`statusText\` for every status, so that meaning never rests on
colour, and keep it to a few words: it stays on one line. Format sizes before
passing them as \`meta\`, for example with \`Intl.NumberFormat\` and
\`style: 'unit'\`. Give \`progressLabel\` and each action button a name that
includes the file's name, so that two rows on one page can be told apart.

**Assistive technology.** The bar is a \`progressbar\` named by
\`progressLabel\`. The outcome — \`complete\` or \`error\` — is announced once
from a polite live region; the steps on the way there are not, so a list of
files does not talk over itself. The announcement is \`statusText\` alone, so
where a page lists several files put the file's name in it as visually hidden
text. A row first drawn as already complete or failed is
not announced, so announce a file turned away as it is chosen from the page's
own live region. A long file name is cut with an ellipsis on screen only; the whole name is
still read out, and is the \`title\` on hover.

**Width.** The row fills its container. At narrow widths the name gives up
room first, and a \`title\` cannot be reached by keyboard or touch, so show the
full name elsewhere when the list sits in a narrow column.
`;

/** Sizes are formatted by the caller. The component never builds a number. */
const megabytes = (value: number, locale = 'en-AU') =>
	new Intl.NumberFormat(locale, {
		style: 'unit',
		unit: 'megabyte',
		maximumFractionDigits: 1,
	}).format(value);

const FILE_NAME = 'fleet-vehicles-2026.csv';

/** Sample copy. In a product every one of these is a translated message. */
const COPY = {
	queued: 'Queued',
	uploading: 'Uploading',
	checking: 'Checking rows',
	uploaded: 'Uploaded',
	failed: 'File too large',
} as const;

/** Regression guards: run by the test runner, kept out of the docs page and rendered once in Chromatic rather than once per theme. */
const TEST_ONLY_TAGS = ['test', '!autodocs', 'skip-themes'];

const removeButton = (label: string, onClick?: () => void) => (
	<Button
		aria-label={label}
		minimal
		onClick={onClick}
		rounded
		size="small"
		withDoubleClicks
	>
		<Icon icon={XIcon} />
	</Button>
);

const retryButton = (label: string, onClick?: () => void) => (
	<Button
		aria-label={label}
		minimal
		onClick={onClick}
		rounded
		size="small"
		withDoubleClicks
	>
		<Icon icon={ArrowClockwiseIcon} />
	</Button>
);

const INLINE_RADIO = 'inline-radio';
const VALUE_NOW = 'aria-valuenow';

const onRetry = fn();
const onRemove = fn();

const meta = {
	title: 'Components/FileRow',
	component: FileRow,
	tags: ['new'],
	parameters: {
		docs: {
			description: { component: GUIDE },
		},
	},
	args: {
		name: FILE_NAME,
		meta: megabytes(2.4),
		icon: FileCsvIcon,
		status: 'uploading',
		progress: 0.45,
		progressLabel: `Uploading ${FILE_NAME}`,
		statusText: COPY.uploading,
		actions: removeButton(`Remove ${FILE_NAME}`),
	},
	argTypes: {
		status: {
			control: INLINE_RADIO,
			options: ['queued', 'uploading', 'processing', 'complete', 'error'],
		},
		progress: {
			control: { type: 'range', min: 0, max: 1, step: 0.05 },
		},
		as: { control: INLINE_RADIO, options: ['div', 'li'] },
		icon: { control: false },
		actions: { control: false },
		testId: { table: { disable: true } },
	},
} satisfies Meta<typeof FileRow>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * A file part-way through its upload. While `progress` is known the row draws
 * the bar, and `statusText` waits until the bar is gone.
 */
export const Standard: Story = {};

/** Waiting its turn. There is nothing to measure yet, so the row shows the status in words. */
export const Queued: Story = {
	args: {
		status: 'queued',
		progress: undefined,
		statusText: COPY.queued,
	},
};

/** The bytes are on their way and the amount is known, so the bar is drawn. */
export const Uploading: Story = {
	args: {
		status: 'uploading',
		progress: 0.7,
	},
};

/**
 * Before the first progress figure arrives there is nothing to draw a bar
 * from. Leave `progress` out and the row shows `statusText` in the same cell.
 */
export const UploadingWithoutProgress: Story = {
	args: {
		status: 'uploading',
		progress: undefined,
		statusText: 'Starting upload',
	},
};

/**
 * The file has arrived and the server is working on it. Most of the time the
 * amount is not known, so the status is in words.
 */
export const Processing: Story = {
	args: {
		status: 'processing',
		progress: undefined,
		progressLabel: `Checking ${FILE_NAME}`,
		statusText: COPY.checking,
	},
};

/** When the server does report how far through it is, pass `progress` and the bar comes back. */
export const ProcessingWithProgress: Story = {
	args: {
		status: 'processing',
		progress: 0.3,
		progressLabel: `Checking ${FILE_NAME}`,
	},
};

/** Done. The status text takes the success colour, and the words still say so. */
export const Complete: Story = {
	args: {
		status: 'complete',
		progress: 1,
		statusText: COPY.uploaded,
	},
};

/**
 * Failed. The status text takes the alert colour and says what went wrong. The
 * action slot is wide enough for a retry beside the remove.
 */
export const Failed: Story = {
	args: {
		status: 'error',
		progress: undefined,
		statusText: COPY.failed,
		actions: (
			<>
				{retryButton(`Retry ${FILE_NAME}`)}
				{removeButton(`Remove ${FILE_NAME}`)}
			</>
		),
	},
};

/**
 * Only `name`, `status` and `progressLabel` are required. With no `meta`,
 * `statusText` or `actions` the row still reserves their space, so it is the
 * same size as a full one. Shown for layout — a real row should always carry
 * `statusText`.
 */
export const RequiredPropsOnly: Story = {
	args: {
		meta: undefined,
		icon: undefined,
		status: 'queued',
		progress: undefined,
		statusText: undefined,
		actions: undefined,
	},
};

const FILE_TYPES: Array<Pick<FileRowProps, 'icon' | 'name'>> = [
	{ icon: FileCsvIcon, name: FILE_NAME },
	{ icon: FileXlsIcon, name: 'service-history.xlsx' },
	{ icon: FilePdfIcon, name: 'insurance-certificate.pdf' },
	{ icon: undefined, name: 'notes.txt' },
];

/**
 * `icon` takes any icon from `@autoguru/icons`. It is decorative, so the file
 * name has to carry the type on its own. With no `icon` the row draws the
 * plain `FileIcon`.
 */
export const FileTypeIcons: Story = {
	render: (args) => (
		<Stack space="2">
			{FILE_TYPES.map(({ icon, name }) => (
				<FileRow
					{...args}
					icon={icon}
					key={name}
					name={name}
					progressLabel={`Uploading ${name}`}
				/>
			))}
		</Stack>
	),
	args: {
		status: 'complete',
		progress: undefined,
		statusText: COPY.uploaded,
		actions: undefined,
	},
};

interface ListedFile
	extends Pick<
		FileRowProps,
		'name' | 'icon' | 'status' | 'progress' | 'statusText'
	> {
	megabytes: number;
	progressLabel: string;
	canRetry?: boolean;
}

const LISTED_FILES: ListedFile[] = [
	{
		name: FILE_NAME,
		icon: FileCsvIcon,
		megabytes: 2.4,
		status: 'complete',
		statusText: COPY.uploaded,
		progressLabel: `Uploading ${FILE_NAME}`,
	},
	{
		name: 'service-history.xlsx',
		icon: FileXlsIcon,
		megabytes: 8.1,
		status: 'processing',
		statusText: COPY.checking,
		progressLabel: 'Checking service-history.xlsx',
	},
	{
		name: 'insurance-certificate.pdf',
		icon: FilePdfIcon,
		megabytes: 1.2,
		status: 'uploading',
		progress: 0.45,
		statusText: COPY.uploading,
		progressLabel: 'Uploading insurance-certificate.pdf',
	},
	{
		name: 'driver-licences.pdf',
		icon: FilePdfIcon,
		megabytes: 14.6,
		status: 'error',
		statusText: COPY.failed,
		progressLabel: 'Uploading driver-licences.pdf',
		canRetry: true,
	},
	{
		name: 'fuel-cards.csv',
		icon: FileCsvIcon,
		megabytes: 0.3,
		status: 'queued',
		statusText: COPY.queued,
		progressLabel: 'Uploading fuel-cards.csv',
	},
];

/**
 * All five statuses as a list. Render each row `as="li"` inside a `ul` so the
 * page says how many files there are. Overdrive's reset takes the markers off
 * every list, and Safari then stops reporting it as one, so give the `ul`
 * `role="list"`. Every row is the same height, and the names, bars and
 * buttons line up down the list.
 */
export const AsListItems: Story = {
	render: (args) => (
		<Box as="ul" display="flex" flexDirection="column" gap="2" role="list">
			{LISTED_FILES.map((file) => (
				<FileRow
					{...args}
					actions={
						<>
							{file.canRetry
								? retryButton(`Retry ${file.name}`)
								: null}
							{removeButton(`Remove ${file.name}`)}
						</>
					}
					as="li"
					icon={file.icon}
					key={file.name}
					meta={megabytes(file.megabytes)}
					name={file.name}
					progress={file.progress}
					progressLabel={file.progressLabel}
					status={file.status}
					statusText={file.statusText}
				/>
			))}
		</Box>
	),
};

const GERMAN_NAME =
	'Fahrzeugbestandsübersicht-Kraftfahrzeughaftpflichtversicherung-Geschäftsjahr-2026-endgültige-Fassung-überarbeitet-nach-Rücksprache-mit-der-Buchhaltung-und-der-Fuhrparkleitung.csv';
const GERMAN_STATUS =
	'Hochladen fehlgeschlagen. Die Datei überschreitet die zulässige Höchstgröße von 10 MB und enthält Spalten, die nicht zugeordnet werden konnten. Bitte prüfen Sie die Datei und versuchen Sie es erneut.';
const JAPANESE_NAME =
	'車両管理台帳_自動車損害賠償責任保険_2026年度_最終版_経理部および車両管理責任者との確認後に修正済み_全営業所分_整備履歴および走行距離記録を含む_社外秘.csv';
const JAPANESE_STATUS =
	'アップロードが完了しました。1,240件の車両データを確認し、すべての必須項目が正しく入力されていることを検証しました。次の手順に進んでください。登録内容は車両管理画面からいつでも確認でき、整備履歴と走行距離の記録は各営業所の担当者にも共有されます。変更が必要な場合は、修正したファイルをもう一度アップロードしてください。';

/** The long row from the story's args, under a short one to measure it against. */
const renderBesideShortRow = (args: FileRowProps) => (
	<Stack space="2">
		<FileRow {...meta.args} {...Complete.args} />
		<FileRow {...args} />
	</Stack>
);

const playLongCopy: Story['play'] = async ({ args, canvasElement, step }) => {
	// Chromatic renders the story once per theme into one document, so take
	// the first two rows rather than every copy. The truncation checks below
	// hold at the widths the story is drawn at — the test viewport and both
	// of Chromatic's — not on a canvas wider than the copy.
	const rows = canvasElement.querySelectorAll<HTMLElement>(
		'[data-od-component="file-row"]',
	);
	const short = rows[0];
	const long = rows[1];

	await step('keeps the long row as tall as the short one', async () => {
		await expect(long.getBoundingClientRect().height).toBe(
			short.getBoundingClientRect().height,
		);
	});

	await step('truncates the name on screen and keeps all of it', async () => {
		const name = within(long).getAllByTitle(args.name)[0];

		await expect(name).toHaveTextContent(args.name);
		await expect(name.scrollWidth).toBeGreaterThan(name.clientWidth);
	});

	await step(
		'truncates the status text on screen and keeps all of it',
		async () => {
			const status = within(long).getAllByRole('status')[0];

			await expect(status).toHaveTextContent(String(args.statusText));
			await expect(status.scrollWidth).toBeGreaterThan(
				status.clientWidth,
			);
		},
	);

	await step('keeps every part inside the row', async () => {
		const { right } = long.getBoundingClientRect();

		await expect(long.scrollWidth).toBeLessThanOrEqual(long.clientWidth);

		for (const index of [0, 1, 2]) {
			await expect(
				long.children[index].getBoundingClientRect().right,
			).toBeLessThanOrEqual(right);
		}
	});
};

/**
 * German copy, to show the row holds its shape with long strings. The file
 * name and the status text each stay on one line and are cut with an ellipsis;
 * the size keeps its place at the end of the name line. Nothing wraps, so the
 * row is the same height as the short one above it.
 *
 * The cut is on screen only. A screen reader reads the whole name and the
 * whole status, and the whole name is the `title` on hover. A status too long
 * for the row has no hover fallback, so keep it short and put a longer
 * explanation beside the list.
 */
export const LongCopyGerman: Story = {
	render: renderBesideShortRow,
	args: {
		name: GERMAN_NAME,
		meta: megabytes(1234.5, 'de-DE'),
		status: 'error',
		progress: undefined,
		progressLabel: `${GERMAN_NAME} wird hochgeladen`,
		statusText: GERMAN_STATUS,
		actions: (
			<>
				{retryButton(`${GERMAN_NAME} erneut hochladen`)}
				{removeButton(`${GERMAN_NAME} entfernen`)}
			</>
		),
	},
	play: playLongCopy,
};

/** The same with Japanese copy, which has no spaces to break at. */
export const LongCopyJapanese: Story = {
	render: renderBesideShortRow,
	args: {
		name: JAPANESE_NAME,
		meta: megabytes(1234.5, 'ja-JP'),
		status: 'complete',
		progress: undefined,
		progressLabel: `${JAPANESE_NAME}をアップロード中`,
		statusText: JAPANESE_STATUS,
		actions: removeButton(`${JAPANESE_NAME}を削除`),
	},
	play: playLongCopy,
};

/**
 * The progress bar's role, name and value, the live region, and the path to
 * the action buttons by keyboard.
 */
export const InteractionTest: Story = {
	tags: TEST_ONLY_TAGS,
	args: {
		status: 'uploading',
		progress: 0.456,
		actions: (
			<>
				{retryButton(`Retry ${FILE_NAME}`, onRetry)}
				{removeButton(`Remove ${FILE_NAME}`, onRemove)}
			</>
		),
	},
	play: async ({ args, canvasElement, step, userEvent }) => {
		const canvas = within(canvasElement);

		await step('names the progress bar and reports its value', async () => {
			const bar = canvas.getAllByRole('progressbar', {
				name: args.progressLabel,
			})[0];

			await expect(bar).toHaveAttribute('aria-valuemin', '0');
			await expect(bar).toHaveAttribute('aria-valuemax', '100');
			await expect(bar).toHaveAttribute(VALUE_NOW, '46');
		});

		await step(
			'keeps the status text back while the bar is showing',
			async () => {
				const status = canvas.getAllByRole('status')[0];

				await expect(
					canvas.queryAllByText(String(args.statusText)),
				).toHaveLength(0);
				await expect(status).toBeEmptyDOMElement();
			},
		);

		await step('offers the whole file name as the title', async () => {
			const name = canvas.getAllByTitle(args.name)[0];

			await expect(name).toHaveTextContent(args.name);
		});

		await step('reaches both actions by keyboard, in order', async () => {
			const retry = canvas.getAllByRole('button', {
				name: `Retry ${FILE_NAME}`,
			})[0];
			const remove = canvas.getAllByRole('button', {
				name: `Remove ${FILE_NAME}`,
			})[0];

			await userEvent.tab();
			await expect(retry).toHaveFocus();

			await userEvent.tab();
			await expect(remove).toHaveFocus();
		});

		await step(
			'activates the focused action from the keyboard',
			async () => {
				onRetry.mockClear();
				onRemove.mockClear();

				await userEvent.keyboard('{Enter}');

				await expect(onRemove).toHaveBeenCalledTimes(1);
				await expect(onRetry).not.toHaveBeenCalled();
			},
		);
	},
};

interface RowState {
	label: string;
	props: Partial<FileRowProps>;
}

/**
 * Every state the row can be in, including the bare minimum, the fullest, and
 * content that brings more than one line of plain text.
 */
const LAYOUT_STATES: RowState[] = [
	{
		label: 'queued',
		props: { status: 'queued', statusText: COPY.queued },
	},
	{
		label: 'uploading, amount not known',
		props: { status: 'uploading', statusText: 'Starting upload' },
	},
	{
		label: 'uploading at 0',
		props: { status: 'uploading', progress: 0, statusText: COPY.uploading },
	},
	{
		label: 'uploading at 45%',
		props: {
			status: 'uploading',
			progress: 0.45,
			statusText: COPY.uploading,
		},
	},
	{
		label: 'uploading at 100%',
		props: { status: 'uploading', progress: 1, statusText: COPY.uploading },
	},
	{
		label: 'processing',
		props: { status: 'processing', statusText: COPY.checking },
	},
	{
		label: 'processing with progress',
		props: { status: 'processing', progress: 0.3 },
	},
	{
		label: 'complete',
		props: { status: 'complete', progress: 1, statusText: COPY.uploaded },
	},
	{
		label: 'error with two actions',
		props: {
			status: 'error',
			statusText: COPY.failed,
			actions: (
				<>
					{retryButton(`Retry ${FILE_NAME}`)}
					{removeButton(`Remove ${FILE_NAME}`)}
				</>
			),
		},
	},
	{
		label: 'no meta, status text or actions',
		props: {
			status: 'queued',
			meta: undefined,
			statusText: undefined,
			actions: undefined,
		},
	},
	{
		label: 'long name and status',
		props: {
			status: 'error',
			name: GERMAN_NAME,
			statusText: GERMAN_STATUS,
		},
	},
	{
		label: 'status text on two lines',
		props: {
			status: 'error',
			statusText: (
				<>
					{COPY.failed}
					<br />
					{COPY.failed}
				</>
			),
		},
	},
	{
		label: 'status text in a larger Text',
		props: {
			status: 'complete',
			statusText: <Text size="6">{COPY.uploaded}</Text>,
		},
	},
];

const NEXT_STATE_LABEL = 'Next state';

/** Draws one row and a button that steps it through `states` in turn. */
const StateStepper = ({
	args,
	states,
}: {
	args: FileRowProps;
	states: RowState[];
}) => {
	const [index, setIndex] = useState(0);
	const { label, props } = states[index];

	return (
		<Stack space="4">
			<FileRow {...args} progress={undefined} {...props} />
			<Button
				onClick={() =>
					setIndex((current) => (current + 1) % states.length)
				}
				size="small"
				withDoubleClicks
			>
				{NEXT_STATE_LABEL}
			</Button>
			<p>{label}</p>
		</Stack>
	);
};

type Rect = Pick<DOMRect, 'x' | 'y' | 'width' | 'height'>;

const boxOf = (element: Element): Rect => {
	const { x, y, width, height } = element.getBoundingClientRect();
	return { x, y, width, height };
};

/**
 * A regression guard, not a usage example. The play function records the
 * row's box, steps it through every state in turn — each status, with and
 * without a progress figure, with two actions and with none, with and without
 * `meta` and `statusText`, with copy far too long for the row, and with
 * content two lines tall or set in a larger size — and asserts the box is the same after each. It also checks the pieces inside
 * the row: the name line, the status cell and the action slot do not move
 * either.
 *
 * It runs under `bun run test:a11y` (`--project=storybook`, real Chromium).
 * jsdom has neither layout nor stylesheets, so no unit test can reach this.
 */
export const ZeroLayoutShift: Story = {
	tags: TEST_ONLY_TAGS,
	render: (args) => <StateStepper args={args} states={LAYOUT_STATES} />,
	play: async ({ canvasElement, step, userEvent }) => {
		const canvas = within(canvasElement);
		const row = canvasElement.querySelector(
			'[data-od-component="file-row"]',
		) as HTMLElement;
		const next = canvas.getAllByRole('button', {
			name: NEXT_STATE_LABEL,
		})[0];
		const parts = () => {
			const body = row.children[1];

			return [
				row,
				row.children[0],
				body,
				row.children[2],
				body.children[0],
				body.children[1],
			];
		};

		const initial = parts().map((part) => boxOf(part));

		await step('starts with no progress bar exposed', async () => {
			await expect(canvas.queryAllByRole('progressbar')).toHaveLength(0);
			await expect(canvas.getAllByText(COPY.queued)[0]).toBeVisible();
		});

		for (const { label } of LAYOUT_STATES.slice(1)) {
			await step(`holds its box: ${label}`, async () => {
				await userEvent.click(next);
				await expect(canvas.getAllByText(label)[0]).toBeVisible();

				await expect(parts().map((part) => boxOf(part))).toEqual(
					initial,
				);
			});
		}
	},
};

const ANNOUNCEMENT_STATES: RowState[] = [
	{
		label: 'uploading at 45%',
		props: {
			status: 'uploading',
			progress: 0.45,
			statusText: COPY.uploading,
		},
	},
	{
		label: 'processing',
		props: { status: 'processing', statusText: COPY.checking },
	},
	{
		label: 'error',
		props: { status: 'error', statusText: COPY.failed },
	},
	{
		label: 'uploading again',
		props: {
			status: 'uploading',
			progress: 0.1,
			statusText: COPY.uploading,
		},
	},
	{
		label: 'complete',
		props: { status: 'complete', progress: 1, statusText: COPY.uploaded },
	},
];

/**
 * Only the outcome is announced. The live region is on the page from the
 * start and stays empty while the file is on its way — the bar and the words
 * for a step in between are not news — then takes the status text when the
 * row fails or completes. A retry empties it again, so the next outcome is
 * announced too. The progress bar leaves the accessibility tree whenever it is
 * not drawn.
 */
export const StatusAnnouncement: Story = {
	tags: TEST_ONLY_TAGS,
	render: (args) => <StateStepper args={args} states={ANNOUNCEMENT_STATES} />,
	play: async ({ canvasElement, step, userEvent }) => {
		const canvas = within(canvasElement);
		const status = canvas.getAllByRole('status')[0];
		const next = canvas.getAllByRole('button', {
			name: NEXT_STATE_LABEL,
		})[0];
		const advanceTo = async (label: string) => {
			await userEvent.click(next);
			await expect(canvas.getAllByText(label)[0]).toBeVisible();
			// The same element throughout: a region added along with its
			// news is not announced.
			await expect(canvas.getAllByRole('status')[0]).toBe(status);
		};

		await step(
			'mounts the live region empty, before there is news',
			async () => {
				await expect(status).toBeEmptyDOMElement();
				await expect(canvas.getAllByRole('progressbar')).toHaveLength(
					1,
				);
			},
		);

		await step('says nothing for a step on the way', async () => {
			await advanceTo('processing');

			await expect(status).toBeEmptyDOMElement();
			await expect(canvas.getAllByText(COPY.checking)[0]).toBeVisible();
			await expect(canvas.queryAllByRole('progressbar')).toHaveLength(0);
		});

		await step('announces a failure', async () => {
			await advanceTo('error');

			await expect(status).toHaveTextContent(COPY.failed);
			// Once only: the plain status text has given way to the region.
			await expect(canvas.getAllByText(COPY.failed)).toHaveLength(1);
			await expect(canvas.queryAllByRole('progressbar')).toHaveLength(0);
		});

		await step('empties the region on a retry', async () => {
			await advanceTo('uploading again');

			await expect(status).toBeEmptyDOMElement();
			await expect(canvas.getAllByRole('progressbar')).toHaveLength(1);
		});

		await step('announces completion', async () => {
			await advanceTo('complete');

			await expect(status).toHaveTextContent(COPY.uploaded);
			await expect(canvas.getAllByText(COPY.uploaded)).toHaveLength(1);
			await expect(canvas.queryAllByRole('progressbar')).toHaveLength(0);
		});
	},
};

/**
 * What the bar reports at the ends of its range and beyond them, and when it
 * is not drawn at all. The first four rows draw a bar; the last two do not.
 * The play function counts across the whole canvas, so the story is drawn
 * once (`skip-themes`) rather than once per theme.
 */
export const ProgressBounds: Story = {
	tags: TEST_ONLY_TAGS,
	render: (args) => (
		<Stack space="2">
			<FileRow {...args} progress={1.7} />
			<FileRow {...args} progress={-0.5} />
			<FileRow {...args} progress={0.999} />
			<FileRow {...args} progress={0.58} />
			<FileRow {...args} progress={Number.NaN} />
			<FileRow
				{...args}
				progress={1}
				status="complete"
				statusText={COPY.uploaded}
			/>
		</Stack>
	),
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const bars = canvas.getAllByRole('progressbar');

		await step('clamps a value outside the range', async () => {
			await expect(bars[0]).toHaveAttribute(VALUE_NOW, '100');
			await expect(bars[1]).toHaveAttribute(VALUE_NOW, '0');
		});

		await step('reads 100 only for a full bar', async () => {
			await expect(bars[2]).toHaveAttribute(VALUE_NOW, '99');
		});

		await step('rounds to the nearest whole percentage', async () => {
			// 0.58 * 100 is 57.99999999999999 in floating point.
			await expect(bars[3]).toHaveAttribute(VALUE_NOW, '58');
		});

		await step(
			'draws no bar when the amount is not a number, or the file is done',
			async () => {
				await expect(bars).toHaveLength(4);
				// The one row with no amount shows its status in words.
				const words = canvas.getAllByText(String(args.statusText));

				await expect(words).toHaveLength(1);
				await expect(words[0]).toBeVisible();
				await expect(
					canvas.getAllByRole('status')[5],
				).toHaveTextContent(COPY.uploaded);
			},
		);
	},
};
