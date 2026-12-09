import * as React from 'react';
import { expect, waitFor, within } from 'storybook/test';

import { Actions } from '../Actions/Actions';
import { Button } from '../Button/Button';
import { StandardModal } from '../StandardModal/StandardModal';
import { Text } from '../Text/Text';

import { ToastProvider, useToast } from './Toast';

export default {
	title: 'Components/Toast (useToast)',
	decorators: [
		(Story) => (
			<ToastProvider>
				<Story />
			</ToastProvider>
		),
	],
};

export const Standard = () => {
	const toast = useToast();

	return (
		<Actions>
			<Button onClick={() => toast.success('Successful message!')}>
				Success
			</Button>
			<Button onClick={() => toast.danger('Danger  message!')}>
				Danger
			</Button>
			<Button
				onClick={() =>
					toast.information(
						<Text>
							Im some text, which is <Text strong>bolded!</Text>
						</Text>,
					)
				}
			>
				Custom
			</Button>
		</Actions>
	);
};

export const InsideModal = {
	render: () => {
		const toast = useToast();

		return (
			<StandardModal isOpen title="Test inside modal">
				<div style={{ padding: 20 }}>
					<Button
						onClick={() => toast.success('Successful message!')}
					>
						Success
					</Button>
				</div>
			</StandardModal>
		);
	},

	parameters: {
		chromatic: { disable: true },
	},
};

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const FIRST = 'Saved the booking';
const SECOND = 'Sent the invoice';

/**
 * Story-only: the keyframe animation an element runs, read from its computed
 * style, so a short entrance that has already ended still counts. Returns its
 * duration and its first keyframe.
 */
const entranceOf = (element: Element) => {
	const { animationName, animationDuration } = getComputedStyle(element);
	if (animationName === 'none') return null;
	const keyframes = Array.from(document.styleSheets)
		.flatMap((sheet) => Array.from(sheet.cssRules))
		.find(
			(rule): rule is CSSKeyframesRule =>
				rule instanceof CSSKeyframesRule && rule.name === animationName,
		);
	const from = keyframes?.cssRules[0] as CSSKeyframeRule | undefined;
	return {
		duration: animationDuration,
		from: {
			opacity: from?.style.opacity,
			// Up from above its place: a negative vertical offset.
			fromAbove: /translateY\(calc\(.+\* -1\)\)/.test(
				from?.style.transform ?? '',
			),
		},
	};
};

const DROP_IN = { duration: '0.2s', from: { opacity: '0', fromAbove: true } };

/** Story-only: resolves once every toast's animations have finished. */
const settle = () =>
	Promise.all(
		Array.from(document.querySelectorAll('[role="alert"]'))
			.flatMap((toast) => toast.getAnimations({ subtree: true }))
			.map(({ finished }) => finished),
	);

/**
 * Each toast drops in as it fades in, and a toast that arrives leaves the ones
 * already showing where they are. Nothing moves for a reader who has asked
 * for less motion.
 */
export const EntranceTest = {
	// Out of Chromatic and the theme matrix: it asserts on animations
	// mid-flight and has no stable visual state to capture.
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { chromatic: { disable: true } },
	render: () => {
		const toast = useToast();
		return (
			<Actions>
				<Button withDoubleClicks onClick={() => toast.success(FIRST)}>
					First
				</Button>
				<Button withDoubleClicks onClick={() => toast.success(SECOND)}>
					Second
				</Button>
			</Actions>
		);
	},
	play: async ({ canvasElement, userEvent, step }) => {
		const reduced = globalThis.matchMedia(REDUCED_MOTION).matches;
		const canvas = within(canvasElement);
		const page = within(document.body);
		const toastOf = async (text: string) => {
			const found = await page.findByText(text);
			return found.closest('[role="alert"]') as HTMLElement;
		};

		await step(
			reduced
				? 'a toast appears in place'
				: 'a toast drops in as it fades in',
			async () => {
				await userEvent.click(
					canvas.getAllByRole('button', { name: 'First' })[0],
				);
				const first = await toastOf(FIRST);
				await expect(entranceOf(first)).toEqual(
					reduced ? null : DROP_IN,
				);
				await settle();
				await expect(getComputedStyle(first).opacity).toBe('1');
				await expect(getComputedStyle(first).transform).toBe('none');
			},
		);

		await step('the next toast leaves the first where it is', async () => {
			const first = await toastOf(FIRST);
			const before = first.getBoundingClientRect().toJSON();
			await userEvent.click(
				canvas.getAllByRole('button', { name: 'Second' })[0],
			);
			const second = await toastOf(SECOND);
			await expect(entranceOf(second)).toEqual(reduced ? null : DROP_IN);
			await expect(first.getBoundingClientRect().toJSON()).toEqual(
				before,
			);
			await settle();
			await waitFor(() =>
				expect(first.getBoundingClientRect().toJSON()).toEqual(before),
			);
		});
	},
};
