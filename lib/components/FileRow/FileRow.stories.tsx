import {
	ArrowClockwiseIcon,
	FileCsvIcon,
	FilePdfIcon,
	FileXlsIcon,
	XIcon,
} from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, fn, waitFor, within } from 'storybook/test';

import { overdriveTokens as vars } from '../../themes/theme.css';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { EAlignment } from '../Positioner/alignment';
import { Stack } from '../Stack/Stack';
import { Tooltip } from '../Tooltip/Tooltip';

import { FileRow, type FileRowProps } from './FileRow';

const GUIDE = `
\`FileRow\` is one file in an upload list: its type icon, name and size, where
it is up to, and the actions the user can take on it.

> ⚠️ **It is presentational.** The caller owns the upload, the status and every
> word on screen. Nothing in it needs translating, and nothing in it uploads.

**The name leads.** It sits on one line beside the actions. Where the row is
too narrow for it, it is cut in the middle, so its end and its extension stay
in view: \`fleet-vehi…2026.csv\`. A row less than 360 px wide inside its
padding is compact: the icon tile, the gaps and the space between the buttons
tighten, and the cut keeps two characters before the extension instead of four
(\`fleet-vehi…26.csv\`), so the start of the name stays recognisable. The
row's own width decides, not the viewport's. The size and the status share one
quieter line under the name, which runs the width of the row. The icon spans
the two lines, and the action buttons are centred on the name.

**Each status looks like itself.** A file being worked on draws the progress
bar when \`progress\` is known, and a turning ring when it is not. A finished file
gets a tick and the success colour. A failed one gets a warning, the alert
colour and a tinted icon, so failures can be picked out down a list. The words
are always there: none of this rests on colour or on the bar alone.

**It stays put.** With a few words of status, the row is the same height in
all five statuses, and the status line has the same room whether the row holds
two buttons, one or none. A list of these does not move as its files progress.
A second button takes its room from the name, which is then cut sooner.

**Only the name is cut.** CSS makes the cut, so nothing is measured and
nothing moves once drawn. The whole name is still read out and offered as the
\`title\` on hover. A status too long for its line is never cut: it wraps and
the row grows.

**Copy.** Pass \`statusText\` for every status and keep it to a few words.
While the bar shows, \`statusText\` sits after it, so that is the place for
the figure: \`45%\`, formatted by the caller. Format sizes before passing them
as \`meta\`, for example with \`Intl.NumberFormat\` and \`style: 'unit'\`. Give
\`progressLabel\` and each action button a name that includes the file's
name, so that two rows on one page can be told apart.

**Actions.** The slot is as wide as its buttons and never narrower than one,
and is held while it is empty, so a row keeps its places when a button comes
or goes; the name runs on into an empty slot. A second button,
such as a retry on a failed file, takes its room from the name. Icon-only
buttons need a tooltip as well as a name: the stories wrap each in
\`Tooltip\`.

**Motion.** The bar fills with \`ProgressBar\`'s own transition. The ring
turns by transform alone and stands still under
\`prefers-reduced-motion\`. A file that completes while its bar shows keeps
the bar until it has filled to the end, then the outcome fades in where it
was and its tick grows in: 350 ms in all, opacity and transform only, so the
row keeps its height. A failure fades in without filling the bar. A row first
drawn with an outcome, and every row under \`prefers-reduced-motion\`, shows
the outcome at once.

**Colour.** The bar is neutral, not green: the default green fill does not
reach 3:1 against the row. Green is kept for the finished file. A ring around
the bar shows where it ends, from an empty bar onwards.

**Assistive technology.** The bar is a \`progressbar\` named by
\`progressLabel\`. The outcome — \`complete\` or \`error\` — is announced once
from a polite live region; the steps on the way there are not, so a list of
files does not talk over itself. The announcement is \`statusText\` alone, so
where a page lists several files put the file's name in it as visually hidden
text. A row first drawn as already complete or failed is not announced, so
announce a file turned away as it is chosen from the page's own live region.

**Width.** The row fills its container, so give that container a width of its
own rather than one that follows its content.
`;

/** Sizes are formatted by the caller. The component never builds a number. */
const megabytes = (value: number, locale = 'en-AU') =>
	new Intl.NumberFormat(locale, {
		style: 'unit',
		unit: 'megabyte',
		maximumFractionDigits: 1,
	}).format(value);

/** So is a percentage. */
const percent = (value: number, locale = 'en-AU') =>
	new Intl.NumberFormat(locale, { style: 'percent' }).format(value);

const FILE_NAME = 'fleet-vehicles-2026.csv';

/** Sample copy. In a product every one of these is a translated message. */
const COPY = {
	queued: 'Queued',
	uploading: 'Uploading',
	checking: 'Checking rows',
	uploaded: 'Uploaded',
	failed: 'Upload failed',
} as const;

/** Regression guards: run by the test runner, kept out of the docs page and rendered once in Chromatic rather than once per theme. */
const TEST_ONLY_TAGS = ['test', '!autodocs', 'skip-themes'];

/**
 * An icon-only action: an accessible name that says which file, and a
 * tooltip that says what the button does.
 */
const actionButton = (
	icon: typeof XIcon,
	tooltip: string,
	label: string,
	onClick?: () => void,
) => (
	<Tooltip alignment={EAlignment.TOP} label={tooltip}>
		<Button
			aria-label={label}
			minimal
			onClick={onClick}
			size="small"
			withDoubleClicks
		>
			<Icon icon={icon} />
		</Button>
	</Tooltip>
);

const removeButton = (
	label: string,
	onClick?: () => void,
	tooltip = 'Remove',
) => actionButton(XIcon, tooltip, label, onClick);

const retryButton = (label: string, onClick?: () => void, tooltip = 'Retry') =>
	actionButton(ArrowClockwiseIcon, tooltip, label, onClick);

const INLINE_RADIO = 'inline-radio';
const VALUE_NOW = 'aria-valuenow';

const onRetry = fn();
const onRemove = fn();

const meta = {
	title: 'Components/File Row',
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
		statusText: percent(0.45),
		actions: removeButton(`Remove ${FILE_NAME}`),
	},
	decorators: [
		// A list of files sits in a form or a dialog, not across a whole page.
		(Story) => (
			<div style={{ maxInlineSize: vars.contentWidth.small }}>
				<Story />
			</div>
		),
	],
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
 * the bar, with `statusText` after it: here the figure, formatted by the
 * caller.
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

/**
 * Before the first progress figure arrives there is nothing to draw a bar
 * from. Leave `progress` out and the row shows a turning ring and `statusText`
 * on the same line.
 */
export const UploadingWithoutProgress: Story = {
	args: {
		status: 'uploading',
		progress: undefined,
		statusText: 'Starting upload',
	},
};

/** The bytes are on their way and the amount is known, so the bar is drawn. */
export const Uploading: Story = {
	args: {
		status: 'uploading',
		progress: 0.7,
		statusText: percent(0.7),
	},
};

/**
 * The file has arrived and the server is working on it. Most of the time the
 * amount is not known, so the status is in words, with a turning ring to show
 * it is moving.
 */
export const Processing: Story = {
	args: {
		status: 'processing',
		progress: undefined,
		progressLabel: `Checking ${FILE_NAME}`,
		statusText: COPY.checking,
	},
};

/**
 * When the server does report how far through it is, pass `progress` and the
 * bar comes back, with the figure after it.
 */
export const ProcessingWithProgress: Story = {
	args: {
		status: 'processing',
		progress: 0.3,
		progressLabel: `Checking ${FILE_NAME}`,
		statusText: percent(0.3),
	},
};

/** Done. The status takes a tick and the success colour, and the words still say so. */
export const Complete: Story = {
	args: {
		status: 'complete',
		progress: 1,
		statusText: COPY.uploaded,
	},
};

/**
 * Failed. The status takes a warning glyph and the alert colour, and says
 * what went wrong. A retry sits beside the remove.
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
 * A failure that needs a sentence. The reason drops under the size where the
 * row is narrow and wraps there, hanging beside its glyph, and the row grows:
 * nothing is cut.
 */
export const FailedWithAReason: Story = {
	args: {
		...Failed.args,
		statusText: 'Upload failed. Check your connection and try again.',
	},
};

/**
 * Only `name`, `status` and `progressLabel` are required. With no `meta`,
 * `statusText` or `actions` the row keeps the status line and the action
 * slot, so it is the same size as a full one. Shown for layout — a real row
 * should always carry `statusText`.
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
		statusText: percent(0.45),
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
 * `role="list"`. Every row is the same height, and the icons, names and
 * remove buttons line up down the list.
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

interface BusyFile extends ListedFile {
	hasRemove?: boolean;
}

const MANY_FILES: BusyFile[] = [
	{
		name: FILE_NAME,
		icon: FileCsvIcon,
		megabytes: 2.4,
		status: 'complete',
		statusText: COPY.uploaded,
		progressLabel: `Uploading ${FILE_NAME}`,
		hasRemove: true,
	},
	{
		name: 'service-history.xlsx',
		icon: FileXlsIcon,
		megabytes: 8.1,
		status: 'complete',
		statusText: COPY.uploaded,
		progressLabel: 'Uploading service-history.xlsx',
		hasRemove: true,
	},
	{
		name: 'insurance-certificate.pdf',
		icon: FilePdfIcon,
		megabytes: 1.2,
		status: 'processing',
		statusText: COPY.checking,
		progressLabel: 'Checking insurance-certificate.pdf',
	},
	{
		name: 'driver-licences.pdf',
		icon: FilePdfIcon,
		megabytes: 14.6,
		status: 'uploading',
		progress: 0.82,
		statusText: percent(0.82),
		progressLabel: 'Uploading driver-licences.pdf',
		hasRemove: true,
	},
	{
		name: 'registration-papers-queensland.pdf',
		icon: FilePdfIcon,
		megabytes: 126.4,
		status: 'uploading',
		progress: 0.08,
		statusText: percent(0.08),
		progressLabel: 'Uploading registration-papers-queensland.pdf',
		hasRemove: true,
	},
	{
		name: 'odometer-readings.csv',
		icon: FileCsvIcon,
		megabytes: 0.3,
		status: 'uploading',
		progress: 0.45,
		statusText: percent(0.45),
		progressLabel: 'Uploading odometer-readings.csv',
		hasRemove: true,
	},
	{
		name: 'fuel-cards.csv',
		icon: FileCsvIcon,
		megabytes: 31.9,
		status: 'error',
		statusText: COPY.failed,
		progressLabel: 'Uploading fuel-cards.csv',
		canRetry: true,
		hasRemove: true,
	},
	{
		name: 'roadside-assistance.pdf',
		icon: FilePdfIcon,
		megabytes: 3.7,
		status: 'queued',
		statusText: COPY.queued,
		progressLabel: 'Uploading roadside-assistance.pdf',
		hasRemove: true,
	},
	{
		name: 'notes.txt',
		megabytes: 0.1,
		status: 'queued',
		statusText: COPY.queued,
		progressLabel: 'Uploading notes.txt',
		hasRemove: true,
	},
];

/**
 * The densest use: a batch of files in a narrow panel, several on their way
 * at once. Sizes of different lengths, rows with two buttons, one and none,
 * and a name cut in the middle all sit in one list. The icons and the
 * remove buttons keep to their columns, and every bar ends at the same edge.
 */
export const ManyFiles: Story = {
	render: (args) => (
		<Box
			as="ul"
			display="flex"
			flexDirection="column"
			gap="2"
			role="list"
			style={{ maxInlineSize: '25rem' }}
		>
			{MANY_FILES.map((file) => (
				<FileRow
					{...args}
					actions={
						<>
							{file.canRetry
								? retryButton(`Retry ${file.name}`)
								: null}
							{file.hasRemove
								? removeButton(`Remove ${file.name}`)
								: null}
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

const ROW_SELECTOR = '[data-od-component="file-row"]';

const lineHeightOf = (element: Element) =>
	Number.parseFloat(getComputedStyle(element).lineHeight);

/**
 * Assistive technology can reach the element: nothing around it is
 * `aria-hidden`, and it is laid out and not made invisible, though it may be
 * clipped or visually hidden.
 */
const expectReadOut = async (element: Element) => {
	await expect(element.closest('[aria-hidden="true"]')).toBeNull();
	await expect(element.getClientRects().length).toBeGreaterThan(0);
	await expect(getComputedStyle(element).visibility).not.toBe('hidden');
};

const playLongCopy: Story['play'] = async ({ args, canvasElement, step }) => {
	await document.fonts.ready;

	// Chromatic renders the story once per theme into one document, so take
	// the first two rows rather than every copy.
	const rows = canvasElement.querySelectorAll<HTMLElement>(ROW_SELECTOR);
	const short = rows[0];
	const long = rows[1];
	const rowBox = long.getBoundingClientRect();

	await step('lets the row grow rather than cut its copy', async () => {
		await expect(rowBox.height).toBeGreaterThan(
			short.getBoundingClientRect().height,
		);
	});

	await step('keeps the name to one line, and keeps all of it', async () => {
		const name = within(long).getAllByTitle(args.name)[0];

		// Matched on its own text: the copy that is read out, not the drawn pieces.
		await expectReadOut(within(long).getByText(args.name));
		// Sub-pixel layout lands a fraction either side of a whole line.
		await expect(name.getBoundingClientRect().height).toBeLessThanOrEqual(
			lineHeightOf(name) + 1,
		);
	});

	await step('shows the whole status text inside the row', async () => {
		const status = within(long).getAllByRole('status')[0];
		const statusBox = status.getBoundingClientRect();

		await expect(status).toHaveTextContent(String(args.statusText));
		await expect(statusBox.height).toBeGreaterThan(lineHeightOf(status));
		await expect(statusBox.left).toBeGreaterThanOrEqual(rowBox.left);
		await expect(statusBox.right).toBeLessThanOrEqual(rowBox.right);
		await expect(statusBox.bottom).toBeLessThanOrEqual(rowBox.bottom);
	});

	await step('keeps every part inside the row', async () => {
		await expect(long.scrollWidth).toBeLessThanOrEqual(long.clientWidth);

		for (const index of [0, 1, 2, 3]) {
			await expect(
				long.children[index].getBoundingClientRect().right,
			).toBeLessThanOrEqual(rowBox.right);
		}
	});
};

/**
 * German copy, far longer than a row is meant to hold. The name keeps to its
 * line, cut in the middle so its extension shows. The status drops under the
 * size and wraps in full, so the row grows downwards. The icon and the buttons
 * stay where they are in a short row.
 *
 * A screen reader reads the whole name, and the whole name is the `title` on
 * hover. A status this long moves the rows under it when it arrives, so keep
 * real ones to a few words and put the explanation beside the list.
 */
export const LongCopyInGerman: Story = {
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
export const LongCopyInJapanese: Story = {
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

const PERSIAN_FILES: Array<
	Pick<
		FileRowProps,
		'name' | 'icon' | 'status' | 'progress' | 'statusText' | 'progressLabel'
	> & { megabytes: number; retryLabel?: string; removeLabel: string }
> = [
	{
		name: 'خودروهای-ناوگان-2026.csv',
		icon: FileCsvIcon,
		megabytes: 2.4,
		status: 'complete',
		statusText: 'بارگذاری شد',
		progressLabel: 'در حال بارگذاری خودروهای-ناوگان-2026.csv',
		removeLabel: 'حذف خودروهای-ناوگان-2026.csv',
	},
	{
		name: 'سوابق-سرویس.xlsx',
		icon: FileXlsIcon,
		megabytes: 8.1,
		status: 'uploading',
		progress: 0.45,
		statusText: percent(0.45, 'fa'),
		progressLabel: 'در حال بارگذاری سوابق-سرویس.xlsx',
		removeLabel: 'حذف سوابق-سرویس.xlsx',
	},
	{
		name: 'driver-licences.pdf',
		icon: FilePdfIcon,
		megabytes: 14.6,
		status: 'error',
		statusText: 'بارگذاری ناموفق بود',
		progressLabel: 'در حال بارگذاری driver-licences.pdf',
		retryLabel: 'بارگذاری دوباره driver-licences.pdf',
		removeLabel: 'حذف driver-licences.pdf',
	},
	{
		name: 'گزارش-بازدید-Q3-2026.pdf',
		icon: FilePdfIcon,
		megabytes: 0.9,
		status: 'processing',
		statusText: 'در حال بررسی',
		progressLabel: 'در حال بررسی گزارش-بازدید-Q3-2026.pdf',
		removeLabel: 'حذف گزارش-بازدید-Q3-2026.pdf',
	},
	{
		name: 'گواهی-بیمه-شخص-ثالث-خودروهای-ناوگان-۱۴۰۵.pdf',
		icon: FilePdfIcon,
		megabytes: 3.7,
		status: 'queued',
		statusText: 'در صف',
		progressLabel:
			'در حال بارگذاری گواهی-بیمه-شخص-ثالث-خودروهای-ناوگان-۱۴۰۵.pdf',
		removeLabel: 'حذف گواهی-بیمه-شخص-ثالث-خودروهای-ناوگان-۱۴۰۵.pdf',
	},
];

/**
 * Persian, set right to left. The row mirrors: the icon leads from the right,
 * the buttons sit on the left, and the bar fills from the right. A long name
 * is cut in the middle in either direction, and a file with a Latin name keeps
 * its own direction inside the row, so it reads left to right with its
 * extension at its end. A Persian name with a Latin run where it would be cut
 * — `Q3-2026.pdf` here — is cut at its end instead, so the run keeps its
 * order.
 */
export const RightToLeft: Story = {
	render: (args) => (
		<Box
			as="ul"
			dir="rtl"
			display="flex"
			flexDirection="column"
			gap="2"
			lang="fa"
			role="list"
		>
			{PERSIAN_FILES.map((file) => (
				<FileRow
					{...args}
					actions={
						<>
							{file.retryLabel
								? retryButton(
										file.retryLabel,
										undefined,
										'تلاش دوباره',
									)
								: null}
							{removeButton(file.removeLabel, undefined, 'حذف')}
						</>
					}
					as="li"
					icon={file.icon}
					key={file.name}
					meta={megabytes(file.megabytes, 'fa')}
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

const LONG_LATIN_NAME = 'registration-papers-queensland-2026-final-signed.pdf';

/**
 * A regression guard, not a usage example. In a narrow column a name far too
 * long for its line keeps to one line. The stem gives way and ends in an
 * ellipsis, the extension and the characters before it stay in view, and the
 * whole name is still in the DOM and in the `title`.
 */
export const NameStaysOnOneLine: Story = {
	tags: TEST_ONLY_TAGS,
	render: (args) => (
		<Stack space="2">
			{[
				{ name: LONG_LATIN_NAME, icon: FilePdfIcon },
				{ name: JAPANESE_NAME, icon: FileCsvIcon },
			].map(({ name, icon }) => (
				<div key={name} style={{ maxInlineSize: '20rem' }}>
					<FileRow {...args} icon={icon} name={name} />
				</div>
			))}
		</Stack>
	),
	args: {
		status: 'complete',
		progress: undefined,
		statusText: COPY.uploaded,
	},
	play: async ({ canvasElement, step }) => {
		await document.fonts.ready;

		const rows = canvasElement.querySelectorAll<HTMLElement>(ROW_SELECTOR);

		for (const [index, name] of [
			LONG_LATIN_NAME,
			JAPANESE_NAME,
		].entries()) {
			const row = rows[index];
			const shown = within(row).getByTitle(name);
			const drawn = row.querySelector('[dir="auto"]') as HTMLElement;
			const stem = drawn.children[0];
			const tail = drawn.children[1];
			const extension = name.slice(name.lastIndexOf('.'));

			await step(
				`keeps the name to one line: ${extension} ${index}`,
				async () => {
					await expect(
						shown.getBoundingClientRect().height,
					).toBeLessThanOrEqual(lineHeightOf(shown) + 1);
				},
			);

			await step(
				`cuts the stem and shows the end whole: ${index}`,
				async () => {
					await expect(stem.scrollWidth).toBeGreaterThan(
						stem.clientWidth,
					);
					await expect(tail.textContent?.endsWith(extension)).toBe(
						true,
					);
					await expect(tail.scrollWidth).toBeLessThanOrEqual(
						tail.clientWidth,
					);
					await expect(
						tail.getBoundingClientRect().right,
					).toBeLessThanOrEqual(
						shown.getBoundingClientRect().right + 1,
					);
				},
			);

			await step(
				`keeps the whole name for assistive technology: ${index}`,
				async () => {
					// Matched on its own text: the copy that is read out, not the drawn pieces.
					await expectReadOut(within(row).getByText(name));
				},
			);
		}
	},
};

/**
 * A regression guard, not a usage example. In a column too narrow for the
 * size, the narrowest bar and the words, the words give way whole: the bar
 * keeps its line and its width, and the row keeps its height.
 */
export const BarKeepsItsLine: Story = {
	tags: TEST_ONLY_TAGS,
	render: (args) => (
		<div style={{ maxInlineSize: '12rem' }}>
			<FileRow {...args} />
		</div>
	),
	args: {
		status: 'processing',
		progress: 0.3,
		statusText: `Checking every row, ${percent(0.3)}`,
	},
	play: async ({ args, canvasElement, step }) => {
		await document.fonts.ready;

		const canvas = within(canvasElement);
		const row = canvasElement.querySelector(ROW_SELECTOR) as HTMLElement;
		const line = row.children[2];
		const bar = canvas.getAllByRole('progressbar')[0];
		const words = canvas.getAllByText(String(args.statusText))[0];

		await step('holds the status line to one line', async () => {
			await expect(
				line.getBoundingClientRect().height,
			).toBeLessThanOrEqual(lineHeightOf(line) + 1);
		});

		await step(
			'keeps the bar on that line, at a width worth drawing',
			async () => {
				await expect(
					bar.getBoundingClientRect().top,
				).toBeGreaterThanOrEqual(line.getBoundingClientRect().top);
				await expect(
					bar.getBoundingClientRect().bottom,
				).toBeLessThanOrEqual(line.getBoundingClientRect().bottom + 1);
				await expect(
					bar.getBoundingClientRect().width,
				).toBeGreaterThanOrEqual(40);
			},
		);

		await step(
			'drops the words whole, and still reads them out',
			async () => {
				// Wrapped out of the line, where the line clips them.
				await expect(
					words.getBoundingClientRect().top,
				).toBeGreaterThanOrEqual(
					line.getBoundingClientRect().bottom - 1,
				);
				await expect(words).toHaveTextContent(String(args.statusText));
				await expectReadOut(words);
			},
		);
	},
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
		statusText: percent(0.456),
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
			'shows the status text beside the bar, and announces nothing yet',
			async () => {
				const status = canvas.getAllByRole('status')[0];
				const words = canvas.getAllByText(String(args.statusText))[0];
				const bar = canvas.getAllByRole('progressbar')[0];

				await expect(words).toBeVisible();
				await expect(status).toBeEmptyDOMElement();
				// On the bar's line, after it.
				await expect(
					words.getBoundingClientRect().left,
				).toBeGreaterThan(bar.getBoundingClientRect().right);
				await expect(words.getBoundingClientRect().top).toBeLessThan(
					bar.getBoundingClientRect().bottom,
				);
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
 * Every state the row can be in with a few words of status, including the
 * bare minimum and the fullest.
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
		props: {
			status: 'processing',
			progress: 0.3,
			statusText: `Checking ${percent(0.3)}`,
		},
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

/** Where a piece starts and how tall it is: what holds while its width may change. */
const startOf = (element: Element) => {
	const { x, y, height } = boxOf(element);
	return { x, y, height };
};

/**
 * A regression guard, not a usage example. The play function records where
 * the row and its pieces sit, steps the row through every state in turn —
 * each status, with and without a progress figure, with two actions and with
 * none, with and without `meta` and `statusText` — and asserts nothing has
 * moved after each. The row, the icon and the status line keep their boxes.
 * The name keeps its start and its height, and the action slot keeps its
 * height and its far edge: a second button takes its room from the name, so
 * the name's width is the one measure allowed to change.
 *
 * It runs under `bun run test:a11y` (`--project=storybook`, real Chromium).
 * jsdom has neither layout nor stylesheets, so no unit test can reach this.
 */
export const ZeroLayoutShift: Story = {
	tags: TEST_ONLY_TAGS,
	render: (args) => <StateStepper args={args} states={LAYOUT_STATES} />,
	play: async ({ canvasElement, step, userEvent }) => {
		const canvas = within(canvasElement);
		const row = canvasElement.querySelector(ROW_SELECTOR) as HTMLElement;
		const next = canvas.getAllByRole('button', {
			name: NEXT_STATE_LABEL,
		})[0];
		const places = () => {
			const actions = boxOf(row.children[3]);

			return {
				row: boxOf(row),
				icon: boxOf(row.children[0]),
				name: startOf(row.children[1]),
				// The status line runs under the actions, so its whole box
				// holds, width included.
				statusLine: boxOf(row.children[2]),
				actions: {
					y: actions.y,
					height: actions.height,
					farEdge: actions.x + actions.width,
				},
			};
		};

		await document.fonts.ready;

		const initial = places();

		await step('starts with no progress bar exposed', async () => {
			await expect(canvas.queryAllByRole('progressbar')).toHaveLength(0);
			await expect(canvas.getAllByText(COPY.queued)[0]).toBeVisible();
		});

		for (const { label } of LAYOUT_STATES.slice(1)) {
			await step(`holds its place: ${label}`, async () => {
				await userEvent.click(next);
				await expect(canvas.getAllByText(label)[0]).toBeVisible();

				await expect(places()).toEqual(initial);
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

			// Once the bar has been seen to reach the end.
			await waitFor(() =>
				expect(status).toHaveTextContent(COPY.uploaded),
			);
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
	args: { statusText: COPY.uploading },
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

				// The row with no amount shows its status in words alone.
				const rows =
					canvasElement.querySelectorAll<HTMLElement>(ROW_SELECTOR);
				const noAmount = within(rows[4]);

				await expect(
					noAmount.queryAllByRole('progressbar'),
				).toHaveLength(0);
				await expect(
					noAmount.getByText(String(args.statusText)),
				).toBeVisible();
				await expect(
					canvas.getAllByRole('status')[5],
				).toHaveTextContent(COPY.uploaded);
			},
		);
	},
};

const FINISH_STATES: RowState[] = [
	{
		label: 'first drawn complete',
		props: { status: 'complete', progress: 1, statusText: COPY.uploaded },
	},
	{
		label: 'uploading at 85%',
		props: {
			status: 'uploading',
			progress: 0.85,
			statusText: percent(0.85),
		},
	},
	{
		label: 'complete',
		props: { status: 'complete', progress: 1, statusText: COPY.uploaded },
	},
];

/** Every animation running in an element and under it. */
const animationsIn = (element: HTMLElement) =>
	element
		.getAnimations({ subtree: true })
		.filter((animation) => animation instanceof CSSAnimation);

/**
 * A regression guard for the finish. A file that completes while its bar
 * shows keeps the bar, full, for a moment, so the bar is seen to reach the
 * end; then the outcome fades in where it was and its tick grows in. The row
 * keeps its height throughout, and the outcome is announced once. A row first
 * drawn as complete does not animate, and under reduced motion the outcome
 * replaces the bar at once.
 */
export const FinishInteractionTest: Story = {
	name: 'Interaction Test: finish',
	tags: TEST_ONLY_TAGS,
	parameters: { chromatic: { disableSnapshot: true } },
	render: (args) => <StateStepper args={args} states={FINISH_STATES} />,
	play: async ({ canvasElement, step, userEvent }) => {
		const canvas = within(canvasElement);
		const row = canvasElement.querySelector(ROW_SELECTOR) as HTMLElement;
		const status = canvas.getAllByRole('status')[0];
		const next = canvas.getAllByRole('button', {
			name: NEXT_STATE_LABEL,
		})[0];
		const reduced = globalThis.matchMedia(
			'(prefers-reduced-motion: reduce)',
		).matches;

		await document.fonts.ready;
		const height = boxOf(row).height;

		await step('a row first drawn complete is simply there', async () => {
			await expect(status).toHaveTextContent(COPY.uploaded);
			await expect(animationsIn(row)).toHaveLength(0);
		});

		await userEvent.click(next);
		await expect(canvas.getAllByRole('progressbar')[0]).toHaveAttribute(
			VALUE_NOW,
			'85',
		);

		await step('the bar is seen to reach the end', async () => {
			await userEvent.click(next);

			if (reduced) {
				await expect(canvas.queryAllByRole('progressbar')).toHaveLength(
					0,
				);
				await expect(status).toHaveTextContent(COPY.uploaded);
			} else {
				await expect(
					canvas.getAllByRole('progressbar')[0],
				).toHaveAttribute(VALUE_NOW, '100');
				// Not announced until the outcome is drawn.
				await expect(status).toBeEmptyDOMElement();
			}
			await expect(boxOf(row).height).toBe(height);
		});

		await step('then the outcome arrives in its place', async () => {
			await waitFor(() =>
				expect(status).toHaveTextContent(COPY.uploaded),
			);
			await expect(canvas.queryAllByRole('progressbar')).toHaveLength(0);
			const arriving = animationsIn(row);
			await expect(arriving.length).toBe(reduced ? 0 : 3);
			await Promise.all(arriving.map(({ finished }) => finished));
			await expect(boxOf(row).height).toBe(height);
			// Announced once: the plain status text has given way to the
			// region.
			await expect(canvas.getAllByText(COPY.uploaded)).toHaveLength(1);
		});
	},
};
