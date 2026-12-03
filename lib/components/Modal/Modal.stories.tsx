import type { Meta, StoryObj } from '@storybook/react-vite';
import * as React from 'react';
import { action } from 'storybook/actions';
import { expect, fn, waitFor, within } from 'storybook/test';

import { useModalOpenState } from '../../stories/helpers';
import { Box } from '../Box/Box';
import { Text } from '../Text/Text';

import { Modal } from './Modal';
import * as styles from './Modal.css';

const meta = {
	title: 'Components/Modal',
	component: Modal,
	parameters: {
		chromatic: { disable: true },
	},
	argTypes: {
		children: { control: false },
	},
	render: ({ isOpen, onRequestClose, ...args }) => (
		<Modal {...args} {...useModalOpenState(isOpen, onRequestClose)} />
	),
} satisfies Meta<typeof Modal>;

export default meta;

type Story = StoryObj<typeof Modal>;

const ModalContent = () => (
	<>
		<Box backgroundColor="gray200" padding="5" borderRadius="medium">
			<p>Hello, I am a modal body!</p>
		</Box>
		<Text size="p1" color="secondary">
			Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
			convallis neque a laoreet maximus. Vestibulum hendrerit quam at mi
			venenatis faucibus at vel nisi. In ut risus et ipsum tincidunt
			tempor. Suspendisse potenti. Praesent faucibus posuere risus, at
			congue mauris porttitor ut. Donec sit amet elit vitae purus dictum
			aliquet quis ut ligula. Orci varius natoque penatibus et magnis dis
			parturient montes, nascetur ridiculus mus. Vestibulum dui sapien,
			porttitor ac erat vel, malesuada rutrum mauris. Nam arcu tellus,
			pretium ut aliquet eget, ultrices vel est. Maecenas dapibus volutpat
			eros a volutpat.
		</Text>
		<br />
		<Text size="p1" color="secondary">
			Sed ante dui, sagittis sit amet tortor nec, egestas tincidunt
			mauris. Phasellus sed felis arcu. Etiam sit amet pharetra risus, a
			posuere magna. Pellentesque finibus arcu vitae orci luctus sagittis.
			Proin porta metus ut dapibus pharetra. Sed interdum mi et tristique
			aliquam. Curabitur finibus at dolor eu fermentum. Cras diam mauris,
			malesuada quis lacinia eu, porttitor at lectus. Duis pellentesque
			ante eget efficitur lacinia. Vivamus ornare venenatis tortor euismod
			imperdiet.
		</Text>
		<br />
		<Text size="p1" color="secondary">
			Nulla condimentum iaculis nisi, quis lobortis ligula. Nulla tempus
			semper velit, id ullamcorper orci molestie vel. Sed maximus nisi ac
			risus malesuada, quis varius purus interdum. Donec volutpat dolor in
			euismod hendrerit. Integer posuere tortor sit amet turpis viverra
			euismod. Mauris scelerisque ex diam, eget sodales erat accumsan vel.
			Etiam interdum odio a tortor fermentum, molestie interdum tellus
			bibendum. Vivamus vitae pulvinar ante. Aenean convallis aliquam
			velit congue ultricies. Aenean vel blandit erat. Mauris quis auctor
			nibh. Morbi dui ipsum, lobortis non nisi vitae, convallis pulvinar
			nunc.
		</Text>
		<br />
		<Text size="p1" color="secondary">
			Morbi mollis massa in eros tempus, ut venenatis ligula posuere. Nam
			ut ante lectus. Integer congue risus arcu, et ornare odio hendrerit
			eu. Mauris arcu ligula, interdum vitae consectetur vitae, volutpat a
			elit. Nulla luctus faucibus ipsum vitae maximus. Quisque in est nec
			libero commodo egestas. Donec faucibus, felis eget euismod
			facilisis, urna tortor molestie ex, eu eleifend leo tellus vel
			ligula. Mauris et urna massa. Integer ultrices massa commodo
			eleifend facilisis. Vestibulum dapibus magna cursus metus
			pellentesque tempor. Donec blandit elementum feugiat. Sed nec congue
			est.
		</Text>
		<br />
		<Text size="p1" color="secondary">
			Nulla quam magna, aliquet et odio non, porta condimentum tellus.
			Maecenas fringilla sodales erat eu facilisis. Nunc rutrum purus quis
			diam tempus laoreet. Fusce gravida arcu et lectus ultricies
			suscipit. Quisque sagittis tempus diam, malesuada posuere lorem
			sagittis et. Duis eget eros nibh. Aenean at augue tincidunt nunc
			consequat porta.
		</Text>
		<br />
		<Text size="p1" color="secondary">
			Nunc ac congue lacus, ac vulputate lectus. Suspendisse vel malesuada
			tellus. In nec fringilla elit. Cras vitae metus et leo convallis
			consectetur. Cras quis congue sapien, vitae aliquet ante. Integer
			sed lorem pretium, vestibulum arcu eu, imperdiet mauris. Nam blandit
			pharetra feugiat. Maecenas eget ante metus. Vivamus pretium ipsum
			justo, a faucibus ex dictum non. Vestibulum et dui diam.
		</Text>
	</>
);

export const Standard: Story = {
	args: {
		isOpen: true,
		onRequestClose: action('onRequestClose'),
		children: <ModalContent />,
	},
};

/**
 * Keyboard behaviour for `closeOnEscapeKeyDown`. Kept off the docs page but
 * left in the sidebar, so you can watch the steps run in the Interactions
 * panel.
 */
export const KeyboardTest: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	args: {
		isOpen: true,
		onRequestClose: fn(),
		children: <ModalContent />,
	},
	play: async ({ args, userEvent, step }) => {
		// The modal renders through a Portal, so it sits outside `canvasElement`
		// — scope queries to the document body rather than the story canvas.
		const portal = within(document.body);

		await step('other keys leave the modal open', async () => {
			await userEvent.keyboard('{Enter}');
			await expect(
				portal.getAllByRole('presentation')[0],
			).toBeInTheDocument();
		});

		await step('Escape closes the modal', async () => {
			await userEvent.keyboard('{Escape}');
			await waitFor(async () => {
				await expect(
					portal.queryAllByRole('presentation'),
				).toHaveLength(0);
			});
		});

		await step('reports the escapeKeyDown reason', async () => {
			await expect(args.onRequestClose).toHaveBeenCalledWith(
				'escapeKeyDown',
			);
		});
	},
};

const listOf = <T,>(list: { length: number; [index: number]: T }): T[] =>
	Array.from({ length: list.length }, (_, index) => list[index]);

/**
 * The keyframes a class plays outside `(prefers-reduced-motion:
 * no-preference)`, which is what someone who asks their system for less motion
 * gets. The `animation` shorthand holds `var()` durations, so the browser can't
 * split it into longhands: match keyframe names in its text instead.
 */
const reducedMotionKeyframes = (className: string) => {
	const keyframes = new Map<string, CSSKeyframesRule>();
	const styleRules: CSSStyleRule[] = [];
	const visit = (rules: CSSRuleList, motionOnly: boolean) => {
		for (const rule of listOf(rules)) {
			if (rule instanceof CSSKeyframesRule)
				keyframes.set(rule.name, rule);
			else if (rule instanceof CSSStyleRule) {
				if (!motionOnly && rule.selectorText.includes(`.${className}`))
					styleRules.push(rule);
			} else if (rule instanceof CSSGroupingRule)
				visit(
					rule.cssRules,
					motionOnly ||
						(rule instanceof CSSMediaRule &&
							rule.conditionText.includes('no-preference')),
				);
		}
	};
	for (const sheet of listOf(document.styleSheets))
		visit(sheet.cssRules, false);

	const played = [...keyframes.values()].filter((frames) =>
		styleRules.some((rule) =>
			`${rule.style.getPropertyValue('animation')} ${rule.style.animationName}`
				.split(/[\s,]+/)
				.includes(frames.name),
		),
	);
	return played.flatMap((frames) =>
		listOf(frames.cssRules).filter(
			(frame): frame is CSSKeyframeRule =>
				frame instanceof CSSKeyframeRule,
		),
	);
};

/**
 * The dialog and its backdrop play an entrance when the modal opens, and end
 * on the resting state. Kept off the docs page.
 */
export const EntranceTest: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	args: {
		isOpen: true,
		onRequestClose: fn(),
		children: <ModalContent />,
	},
	play: async ({ step }) => {
		const portal = within(document.body);
		const dialog = portal.getAllByRole('presentation')[0];
		const backdrop = dialog.previousElementSibling as HTMLElement;

		await step('the dialog and the backdrop animate in', async () => {
			await expect(dialog.getAnimations().length).toBeGreaterThan(0);
			await expect(backdrop.getAnimations().length).toBeGreaterThan(0);
		});

		await step('the entrance ends on the resting state', async () => {
			await Promise.all(
				[...dialog.getAnimations(), ...backdrop.getAnimations()].map(
					({ finished }) => finished,
				),
			);
			const { opacity, transform } = getComputedStyle(dialog);
			await expect(opacity).toBe('1');
			await expect(transform).toBe('none');
			await expect(getComputedStyle(backdrop).opacity).toBe('0.75');
		});

		await step(
			'only the fade plays for people who ask for less motion',
			async () => {
				const frames = reducedMotionKeyframes(styles.entrance);
				await expect(frames.length).toBeGreaterThan(0);
				for (const frame of frames)
					await expect(frame.style.transform).toBe('');
			},
		);
	},
};
