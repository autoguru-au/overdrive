import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, within } from 'storybook/test';

import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

import {
	StageStatusItem,
	type StageStatus,
	type StageStatusItemProps,
} from './StageStatusItem';
import { StageStatusList } from './StageStatusList';

const GUIDE = `
\`StageStatusList\` is a vertical list of named stages, each complete, in
progress, waiting or failed — the steps of a job the user is waiting on, such
as an import. Each stage is a \`StageStatusItem\`.

> ⚠️ **It is presentational.** The caller owns the job, each stage's status and
> every word on screen. Nothing in it needs translating, and nothing in it
> runs the job.

**It stays put.** Every stage has a fixed icon box, and the four status icons
share it. One line is always reserved for \`detail\`, so a short detail that
arrives with a change of status moves nothing. A label or a detail too long for
one line wraps rather than being cut, so nothing is lost in a long translation;
a detail that wraps does make its stage taller, so keep it short where the list
must not move.

**Copy.** Pass \`statusLabel\` for every stage. It is not drawn: it is the
status in words for assistive technology, so meaning never rests on the icon's
colour or shape. Format numbers in \`detail\` before passing them in, for
example with \`Intl.NumberFormat\`.

**Assistive technology.** The list is an ordered list named by \`aria-label\`,
and a polite live region. Each stage is atomic, so a change to it is meant to
be read out as the whole stage — its label, its status, then its detail — so a
listener hears which stage moved on. The list is not meant to be announced when
it is first drawn. How each screen reader voices this varies.
Draw the list with all its stages, keep each stage's \`key\` stable and change
its props in place: a stage added later is announced as new. Do not put text
that ticks, such as a running count, in \`detail\`: every change to it is
announced.

**Motion.** The in-progress icon turns only for a reader who has not asked for
reduced motion. With reduced motion it stands still.
`;

/** Numbers are formatted by the caller. The component never builds one. */
const count = (value: number, locale = 'en-AU') =>
	new Intl.NumberFormat(locale).format(value);

/**
 * Sample copy. In a product every one of these is a translated message, and
 * the two that carry a number are each one pluralised message with a number
 * placeholder: a product never joins a number onto a phrase as this does.
 */
const COPY = {
	list: 'Import progress',
	status: {
		complete: 'Complete',
		inProgress: 'In progress',
		waiting: 'Waiting',
		error: 'Failed',
	} satisfies Record<StageStatus, string>,
	upload: 'Uploading your file',
	read: 'Reading vehicles',
	match: 'Matching service history',
	build: 'Building your fleet',
	uploaded: 'fleet-vehicles-2026.csv',
	found: `${count(1240)} vehicles found`,
	matching: 'This can take a minute',
	unreadable: `${count(37)} rows could not be read`,
	ready: 'Your fleet is ready',
} as const;

type StatusLabels = Record<StageStatus, string>;

/** One stage as the stories describe it. The status label is looked up, so each story names a status once. */
type Stage = Pick<StageStatusItemProps, 'status' | 'label' | 'detail'>;

/**
 * The stages as elements. The key is the stage's place in the list, which
 * does not change as the job runs, so a change of status updates the stage in
 * place.
 */
const renderStages = (
	stages: Stage[],
	statusLabels: StatusLabels = COPY.status,
) =>
	stages.map((stage, index) => (
		<StageStatusItem
			{...stage}
			// eslint-disable-next-line react/no-array-index-key -- the stages of a job keep their order
			key={index}
			statusLabel={statusLabels[stage.status]}
		/>
	));

/** Regression guards: run by the test runner, kept out of the docs page and rendered once in Chromatic rather than once per theme. */
const TEST_ONLY_TAGS = ['test', '!autodocs', 'skip-themes'];

const ITEM = '[data-od-component="stage-status-item"]';
const ICON = '[data-od-component="icon"]';
const HIDDEN = '[aria-hidden="true"]';
const FOCUSABLE =
	'a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]';

/**
 * The pieces of a stage, in the order the component draws them. They have no
 * role to query by. The Interaction Test pins the order, by reading a stage's
 * text as label, status, then detail.
 */
const partsOf = (item: Element) => ({
	iconBox: item.children[0],
	label: item.children[1],
	status: item.children[2],
	detail: item.children[3],
});

/** The name of the animation running on a stage's icon, or `none`. */
const animationOf = (item: HTMLElement) =>
	getComputedStyle(item.querySelector(ICON)!).animationName;

const meta = {
	title: 'Components/StageStatusList',
	component: StageStatusList,
	subcomponents: { StageStatusItem },
	tags: ['new'],
	parameters: {
		docs: {
			description: { component: GUIDE },
		},
	},
	args: {
		'aria-label': COPY.list,
		children: renderStages([
			{ status: 'complete', label: COPY.upload, detail: COPY.uploaded },
			{ status: 'complete', label: COPY.read, detail: COPY.found },
			{
				status: 'inProgress',
				label: COPY.match,
				detail: COPY.matching,
			},
			{ status: 'waiting', label: COPY.build },
		]),
	},
	argTypes: {
		children: { control: false },
		testId: { table: { disable: true } },
	},
} satisfies Meta<typeof StageStatusList>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * A job part-way through: two stages done, one under way and one still to
 * come.
 */
export const Standard: Story = {};

/** Before the job starts every stage is waiting. */
export const Waiting: Story = {
	args: {
		children: renderStages([
			{ status: 'waiting', label: COPY.upload },
			{ status: 'waiting', label: COPY.read },
			{ status: 'waiting', label: COPY.match },
			{ status: 'waiting', label: COPY.build },
		]),
	},
};

/**
 * The first stage is under way. Its icon turns, unless the reader has asked
 * for reduced motion.
 */
export const InProgress: Story = {
	args: {
		children: renderStages([
			{ status: 'inProgress', label: COPY.upload, detail: COPY.uploaded },
			{ status: 'waiting', label: COPY.read },
			{ status: 'waiting', label: COPY.match },
			{ status: 'waiting', label: COPY.build },
		]),
	},
};

/** Every stage is done. */
export const Complete: Story = {
	args: {
		children: renderStages([
			{ status: 'complete', label: COPY.upload, detail: COPY.uploaded },
			{ status: 'complete', label: COPY.read, detail: COPY.found },
			{ status: 'complete', label: COPY.match },
			{ status: 'complete', label: COPY.build, detail: COPY.ready },
		]),
	},
};

/**
 * A stage has failed. Its detail says what went wrong and takes the alert
 * colour; the stages after it are still waiting.
 */
export const Failed: Story = {
	args: {
		children: renderStages([
			{ status: 'complete', label: COPY.upload, detail: COPY.uploaded },
			{ status: 'error', label: COPY.read, detail: COPY.unreadable },
			{ status: 'waiting', label: COPY.match },
			{ status: 'waiting', label: COPY.build },
		]),
	},
};

/**
 * Without any `detail` the line under each label is still reserved, so the
 * list is the same size as one whose stages all carry a detail.
 */
export const WithoutDetail: Story = {
	args: {
		children: renderStages([
			{ status: 'complete', label: COPY.upload },
			{ status: 'inProgress', label: COPY.read },
			{ status: 'waiting', label: COPY.match },
			{ status: 'error', label: COPY.build },
		]),
	},
};

/** The four statuses side by side, each with a detail. */
export const AllStatuses: Story = {
	args: {
		children: renderStages([
			{ status: 'complete', label: COPY.upload, detail: COPY.uploaded },
			{ status: 'inProgress', label: COPY.read, detail: COPY.found },
			{ status: 'waiting', label: COPY.match, detail: COPY.matching },
			{ status: 'error', label: COPY.build, detail: COPY.unreadable },
		]),
	},
};

const GERMAN_STATUS: StatusLabels = {
	complete: 'Abgeschlossen',
	inProgress: 'Wird ausgeführt',
	waiting: 'Ausstehend',
	error: 'Fehlgeschlagen',
};

const GERMAN_STAGES: Stage[] = [
	{
		status: 'complete',
		label: 'Die hochgeladene Fahrzeugbestandsübersicht des Geschäftsjahres 2026 wird vollständig eingelesen und auf fehlende Pflichtangaben geprüft',
		detail: `${count(1240, 'de-DE')} Fahrzeuge wurden gefunden und der Fuhrparkleitung sowie der Buchhaltung zur abschließenden Prüfung bereitgestellt`,
	},
	{
		status: 'inProgress',
		label: 'Kraftfahrzeughaftpflichtversicherungsbestätigungsnummernüberprüfungsverfahren',
		detail: 'Die Versicherungsbestätigungsnummern werden mit den Angaben der Zulassungsstelle abgeglichen. Das kann einige Minuten dauern.',
	},
	{
		status: 'waiting',
		label: 'Zuordnung der Wartungshistorie und der Kilometerstände zu den einzelnen Fahrzeugen aller Niederlassungen',
	},
	{
		status: 'error',
		label: 'Abgleich der Kostenstellen mit den Angaben der Buchhaltung',
		detail: `${count(37, 'de-DE')} Zeilen konnten keiner Kostenstelle zugeordnet werden. Bitte prüfen Sie die Datei und laden Sie sie erneut hoch.`,
	},
];

const JAPANESE_STATUS: StatusLabels = {
	complete: '完了',
	inProgress: '進行中',
	waiting: '待機中',
	error: '失敗',
};

const JAPANESE_STAGES: Stage[] = [
	{
		status: 'complete',
		label: 'アップロードされた2026年度の車両管理台帳を読み込み、すべての必須項目が正しく入力されていることを確認しています',
		detail: `${count(1240, 'ja-JP')}件の車両データを確認し、経理部および車両管理責任者による最終確認のために共有しました`,
	},
	{
		status: 'inProgress',
		label: '自動車損害賠償責任保険の証明書番号を登録情報と照合しています',
		detail: '照合には数分かかることがあります。このページを開いたままお待ちください。完了すると次の手順に自動的に進みます。',
	},
	{
		status: 'waiting',
		label: '全営業所の各車両に整備履歴と走行距離の記録を割り当てます',
	},
	{
		status: 'error',
		label: '原価センターを経理部の登録内容と照合できませんでした',
		detail: `${count(37, 'ja-JP')}行を原価センターに割り当てられませんでした。ファイルを確認して、もう一度アップロードしてください。`,
	},
];

const playLongCopy: Story['play'] = async ({ canvasElement, step }) => {
	// Chromatic renders the story once per theme into one document, so take
	// the first list rather than every copy.
	const list = within(canvasElement).getAllByRole('list')[0];
	const items = within(list).getAllByRole('listitem');

	await step('keeps every stage inside the list', async () => {
		await expect(list.scrollWidth).toBeLessThanOrEqual(list.clientWidth);

		for (const item of items) {
			const { right } = item.getBoundingClientRect();

			await expect(item.scrollWidth).toBeLessThanOrEqual(
				item.clientWidth,
			);

			for (const part of Object.values(partsOf(item))) {
				await expect(
					part.getBoundingClientRect().right,
				).toBeLessThanOrEqual(right);
			}
		}
	});

	await step('wraps a long label instead of cutting it', async () => {
		const { label } = partsOf(items[0]);
		const oneLine = Number.parseFloat(getComputedStyle(label).lineHeight);

		await expect(label.getBoundingClientRect().height).toBeGreaterThan(
			oneLine,
		);
		await expect(label.scrollWidth).toBeLessThanOrEqual(label.clientWidth);
	});

	await step('keeps every icon box the same size and place', async () => {
		const boxes = items.map((item) =>
			partsOf(item).iconBox.getBoundingClientRect(),
		);

		for (const box of boxes) {
			await expect(box.width).toBe(boxes[0].width);
			await expect(box.height).toBe(boxes[0].height);
			await expect(box.x).toBe(boxes[0].x);
		}
	});
};

/**
 * German copy, to show the list holds its shape with long strings. Labels and
 * details wrap onto more lines, a compound too long for the column breaks
 * inside the word, and the icon column keeps its width, so nothing is cut and
 * nothing spills out of the list.
 */
export const LongCopyGerman: Story = {
	decorators: [(story) => <Box maxWidth="small">{story()}</Box>],
	args: {
		'aria-label': 'Importfortschritt',
		children: renderStages(GERMAN_STAGES, GERMAN_STATUS),
	},
	play: playLongCopy,
};

/** The same with Japanese copy, which has no spaces to break at. */
export const LongCopyJapanese: Story = {
	decorators: [(story) => <Box maxWidth="small">{story()}</Box>],
	args: {
		'aria-label': 'インポートの進行状況',
		children: renderStages(JAPANESE_STAGES, JAPANESE_STATUS),
	},
	play: playLongCopy,
};

interface Snapshot {
	/** Names the snapshot on screen, so a play function can wait for it. */
	name: string;
	stages: Stage[];
}

const NEXT_STATE_LABEL = 'Next state';

/** Draws one list and a button that steps it through `snapshots` in turn. */
const ListStepper = ({
	label,
	snapshots,
}: {
	label: string;
	snapshots: Snapshot[];
}) => {
	const [index, setIndex] = useState(0);
	const { name, stages } = snapshots[index];

	return (
		<Stack space="4">
			<StageStatusList aria-label={label}>
				{renderStages(stages)}
			</StageStatusList>
			<Button
				onClick={() =>
					setIndex((current) => (current + 1) % snapshots.length)
				}
				size="small"
				withDoubleClicks
			>
				{NEXT_STATE_LABEL}
			</Button>
			<Text as="p">{name}</Text>
		</Stack>
	);
};

const INTERACTION_SNAPSHOTS: Snapshot[] = [
	{
		name: 'reading',
		stages: [
			{ status: 'complete', label: COPY.upload, detail: COPY.uploaded },
			{ status: 'inProgress', label: COPY.read },
			{ status: 'waiting', label: COPY.match },
			{ status: 'error', label: COPY.build, detail: COPY.unreadable },
		],
	},
	{
		name: 'read',
		stages: [
			{ status: 'complete', label: COPY.upload, detail: COPY.uploaded },
			{ status: 'complete', label: COPY.read, detail: COPY.found },
			{ status: 'waiting', label: COPY.match },
			{ status: 'error', label: COPY.build, detail: COPY.unreadable },
		],
	},
];

/**
 * The list's role and name, each status as text, the live region, the
 * spinner's motion, and a change of status.
 */
export const InteractionTest: Story = {
	tags: TEST_ONLY_TAGS,
	render: (args) => (
		<ListStepper
			label={args['aria-label']}
			snapshots={INTERACTION_SNAPSHOTS}
		/>
	),
	play: async ({ args, canvasElement, step, userEvent }) => {
		const canvas = within(canvasElement);
		const list = canvas.getAllByRole('list', {
			name: args['aria-label'],
		})[0];
		const items = within(list).getAllByRole('listitem');
		const [first, second, third, fourth] = items;

		await step('is an ordered list of the stages', async () => {
			await expect(list.tagName).toBe('OL');
			await expect(items).toHaveLength(4);
		});

		await step('says each status in words', async () => {
			const words = [
				COPY.status.complete,
				COPY.status.inProgress,
				COPY.status.waiting,
				COPY.status.error,
			];

			for (const [index, item] of items.entries()) {
				const [word] = within(item).getAllByText(words[index]);

				// Neither removed nor hidden from assistive technology, and
				// clipped to a pixel so that it is not drawn.
				await expect(word).toBeVisible();
				await expect(word.closest(HIDDEN)).toBeNull();
				await expect(
					word.getBoundingClientRect().width,
				).toBeLessThanOrEqual(1);
			}
		});

		await step('reads a stage as label, status, then detail', async () => {
			await expect(first.textContent).toBe(
				`${COPY.upload}${COPY.status.complete}${COPY.uploaded}`,
			);
		});

		await step('hides the icons from assistive technology', async () => {
			for (const item of items) {
				const icon = item.querySelector(ICON);

				await expect(icon?.closest(HIDDEN)).not.toBeNull();
				await expect(within(item).queryAllByRole('img')).toHaveLength(
					0,
				);
			}
		});

		await step(
			'is a polite live region whose stages are atomic',
			async () => {
				await expect(list).toHaveAttribute('aria-live', 'polite');

				for (const item of items) {
					await expect(item).toHaveAttribute('aria-atomic', 'true');
				}
			},
		);

		await step(
			'turns the in-progress icon only, and only when motion is allowed',
			async () => {
				const motionAllowed = globalThis.matchMedia(
					'(prefers-reduced-motion: no-preference)',
				).matches;

				await expect(animationOf(second) !== 'none').toBe(
					motionAllowed,
				);

				for (const item of [first, third, fourth]) {
					await expect(animationOf(item)).toBe('none');
				}
			},
		);

		await step('holds nothing that takes focus', async () => {
			await expect(list.querySelectorAll(FOCUSABLE)).toHaveLength(0);
		});

		await step('changes a status in place', async () => {
			await userEvent.click(
				canvas.getAllByRole('button', { name: NEXT_STATE_LABEL })[0],
			);

			await expect(
				within(second).getAllByText(COPY.status.complete)[0],
			).toBeInTheDocument();
			await expect(second).toHaveAttribute('data-status', 'complete');
			await expect(
				within(second).getAllByText(COPY.found)[0],
			).toBeVisible();
			await expect(within(list).getAllByRole('listitem')[1]).toBe(second);
		});
	},
};

const STAGE_LABELS = [COPY.upload, COPY.read, COPY.match, COPY.build];

/** Four stages from their statuses and details, in order. */
const stagesOf = (
	...stages: Array<[status: StageStatus, detail?: string]>
): Stage[] =>
	stages.map(([status, detail], index) => ({
		status,
		label: STAGE_LABELS[index],
		detail,
	}));

/**
 * Every state the list can be in: each status, a detail arriving, changing
 * and going, a failure and its retry.
 */
const LAYOUT_SNAPSHOTS: Snapshot[] = [
	{
		name: 'all waiting',
		stages: stagesOf(['waiting'], ['waiting'], ['waiting'], ['waiting']),
	},
	{
		name: 'first in progress',
		stages: stagesOf(['inProgress'], ['waiting'], ['waiting'], ['waiting']),
	},
	{
		name: 'a detail arrives',
		stages: stagesOf(
			['inProgress', COPY.uploaded],
			['waiting'],
			['waiting'],
			['waiting'],
		),
	},
	{
		name: 'first complete',
		stages: stagesOf(
			['complete', COPY.uploaded],
			['inProgress'],
			['waiting'],
			['waiting'],
		),
	},
	{
		name: 'second failed',
		stages: stagesOf(
			['complete', COPY.uploaded],
			['error', COPY.unreadable],
			['waiting'],
			['waiting'],
		),
	},
	{
		name: 'second retried',
		stages: stagesOf(
			['complete', COPY.uploaded],
			['inProgress'],
			['waiting'],
			['waiting'],
		),
	},
	{
		name: 'third in progress',
		stages: stagesOf(
			['complete', COPY.uploaded],
			['complete', COPY.found],
			['inProgress', COPY.matching],
			['waiting'],
		),
	},
	{
		name: 'all complete',
		stages: stagesOf(
			['complete', COPY.uploaded],
			['complete', COPY.found],
			['complete'],
			['complete', COPY.ready],
		),
	},
	{
		name: 'every status with a detail',
		stages: stagesOf(
			['error', COPY.unreadable],
			['waiting', COPY.matching],
			['inProgress', COPY.found],
			['complete', COPY.ready],
		),
	},
	{
		name: 'third failed',
		stages: stagesOf(
			['complete', COPY.uploaded],
			['complete', COPY.found],
			['error', COPY.unreadable],
			['inProgress'],
		),
	},
	{
		name: 'fourth failed',
		stages: stagesOf(
			['complete', COPY.uploaded],
			['complete', COPY.found],
			['complete'],
			['error', COPY.unreadable],
		),
	},
	{
		name: 'all complete, no details',
		stages: stagesOf(
			['complete'],
			['complete'],
			['complete'],
			['complete'],
		),
	},
];

type Rect = Pick<DOMRect, 'x' | 'y' | 'width' | 'height'>;

const boxOf = (element: Element): Rect => {
	const { x, y, width, height } = element.getBoundingClientRect();
	return { x, y, width, height };
};

/**
 * A regression guard, not a usage example. The play function records the
 * list's box, steps it through every state in turn — each status in each
 * stage, a detail arriving, changing and going, a failure and its retry — and
 * asserts the box is the same after each. It also checks the pieces inside:
 * no stage moves, and neither does any icon box, label or detail line.
 *
 * It runs under `yarn test:a11y` (`--project=storybook`, real Chromium).
 * jsdom has neither layout nor stylesheets, so no unit test can reach this.
 */
export const ZeroLayoutShift: Story = {
	tags: TEST_ONLY_TAGS,
	render: (args) => (
		<ListStepper label={args['aria-label']} snapshots={LAYOUT_SNAPSHOTS} />
	),
	play: async ({ canvasElement, step, userEvent }) => {
		const canvas = within(canvasElement);
		const list = canvas.getAllByRole('list')[0];
		const next = canvas.getAllByRole('button', {
			name: NEXT_STATE_LABEL,
		})[0];
		const parts = () => {
			const items = within(list).getAllByRole('listitem');

			return [
				list,
				...items,
				// The icon box, the label and the detail line of every stage.
				...items.flatMap((item) => {
					const { iconBox, label, detail } = partsOf(item);

					return [iconBox, label, detail];
				}),
			];
		};

		const initial = parts().map((part) => boxOf(part));

		await step('reserves the detail line while it is empty', async () => {
			const { detail } = partsOf(
				within(list).getAllByRole('listitem')[0],
			);

			await expect(detail).toBeEmptyDOMElement();
			await expect(detail.getBoundingClientRect().height).toBeGreaterThan(
				0,
			);
		});

		for (const { name } of LAYOUT_SNAPSHOTS.slice(1)) {
			await step(`holds its box: ${name}`, async () => {
				await userEvent.click(next);
				const [shown] = await canvas.findAllByText(name);

				await expect(shown).toBeVisible();

				await expect(parts().map((part) => boxOf(part))).toEqual(
					initial,
				);
			});
		}
	},
};

const ANNOUNCEMENT_SNAPSHOTS: Snapshot[] = [
	{
		name: 'uploading',
		stages: stagesOf(['inProgress'], ['waiting'], ['waiting'], ['waiting']),
	},
	{
		name: 'uploaded',
		stages: stagesOf(['complete'], ['waiting'], ['waiting'], ['waiting']),
	},
	{
		name: 'reading',
		stages: stagesOf(
			['complete'],
			['inProgress'],
			['waiting'],
			['waiting'],
		),
	},
	{
		name: 'matching',
		stages: stagesOf(
			['complete'],
			['complete'],
			['inProgress'],
			['waiting'],
		),
	},
	{
		name: 'matching failed',
		stages: stagesOf(
			['complete'],
			['complete'],
			['error', COPY.unreadable],
			['waiting'],
		),
	},
];

/**
 * What a change of status gives assistive technology to announce. A browser
 * cannot be asked what a screen reader said, so this measures the cause: the
 * changes to text that assistive technology can see. The list and its stages
 * are the same elements from the start — a live region added along with its
 * news is not announced. A change of status alters one piece of exposed text,
 * the status in words, in the stage that changed and in no other; the icon
 * swap is hidden, so it adds nothing. A status that arrives with a detail
 * alters two pieces of text, both inside the one atomic stage.
 *
 * How a screen reader voices those changes is outside this story: that can
 * only be checked by hand, with a screen reader.
 */
export const StatusAnnouncement: Story = {
	tags: TEST_ONLY_TAGS,
	render: (args) => (
		<ListStepper
			label={args['aria-label']}
			snapshots={ANNOUNCEMENT_SNAPSHOTS}
		/>
	),
	play: async ({ canvasElement, step, userEvent }) => {
		const canvas = within(canvasElement);
		const list = canvas.getAllByRole('list')[0];
		const items = within(list).getAllByRole('listitem');
		const next = canvas.getAllByRole('button', {
			name: NEXT_STATE_LABEL,
		})[0];

		const records: MutationRecord[] = [];
		const observer = new MutationObserver((batch) => {
			records.push(...batch);
		});
		observer.observe(list, {
			characterData: true,
			childList: true,
			subtree: true,
		});

		/**
		 * The place in the list of each stage whose exposed text changed since
		 * the last call, once per change, in order. A change outside any of the
		 * original stages comes back as -1.
		 */
		const changedStages = () => {
			records.push(...observer.takeRecords());

			const exposed = records
				.map(({ target }) =>
					target instanceof Element ? target : target.parentElement,
				)
				.filter(
					(element): element is HTMLElement =>
						element !== null && element.closest(HIDDEN) === null,
				);

			records.length = 0;

			return exposed
				.map((element) =>
					items.indexOf(element.closest<HTMLElement>(ITEM)!),
				)
				.sort((a, b) => a - b);
		};

		const advanceTo = async (name: string) => {
			await userEvent.click(next);
			const [shown] = await canvas.findAllByText(name);

			await expect(shown).toBeVisible();

			// The same elements throughout: nothing was taken out and put back.
			const current = within(list).getAllByRole('listitem');

			await expect(canvas.getAllByRole('list')[0]).toBe(list);
			await expect(current).toHaveLength(items.length);

			for (const [index, item] of items.entries()) {
				await expect(current[index]).toBe(item);
			}
		};

		try {
			await step(
				'changes one piece of text when a stage completes',
				async () => {
					await advanceTo('uploaded');

					await expect(changedStages()).toEqual([0]);
					await expect(
						within(items[0]).getAllByText(COPY.status.complete),
					).toHaveLength(1);
				},
			);

			await step(
				'changes one piece of text when a stage starts',
				async () => {
					await advanceTo('reading');

					await expect(changedStages()).toEqual([1]);
					await expect(
						within(items[1]).getAllByText(COPY.status.inProgress),
					).toHaveLength(1);
				},
			);

			await step(
				'changes each stage once when one completes as the next starts',
				async () => {
					await advanceTo('matching');

					await expect(changedStages()).toEqual([1, 2]);
				},
			);

			await step(
				'keeps a failure and its detail inside the one stage',
				async () => {
					await advanceTo('matching failed');

					// Two changes, the status and the detail, and both in the
					// stage that failed.
					await expect(changedStages()).toEqual([2, 2]);
					await expect(items[2].textContent).toBe(
						`${COPY.match}${COPY.status.error}${COPY.unreadable}`,
					);
				},
			);
		} finally {
			observer.disconnect();
		}
	},
};
