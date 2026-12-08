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

/** Story-only: the keyframe animations running on an element. */
const arrivals = (element: HTMLElement) =>
	element
		.getAnimations()
		.filter((animation) => animation instanceof CSSAnimation);

/** Story-only: resolves once every animation on the page has finished. */
const settle = () =>
	Promise.all(document.getAnimations().map(({ finished }) => finished));

/**
 * Each toast drops in as it fades in, and a toast that arrives leaves the ones
 * already showing where they are. Nothing moves for a reader who has asked
 * for less motion.
 */
export const EntranceTest = {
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
					canvas.getByRole('button', { name: 'First' }),
				);
				const first = await toastOf(FIRST);
				await expect(arrivals(first)).toHaveLength(reduced ? 0 : 1);
				await settle();
				await expect(getComputedStyle(first).opacity).toBe('1');
				await expect(getComputedStyle(first).transform).toBe('none');
			},
		);

		await step('the next toast leaves the first where it is', async () => {
			const first = await toastOf(FIRST);
			const before = first.getBoundingClientRect().toJSON();
			await userEvent.click(
				canvas.getByRole('button', { name: 'Second' }),
			);
			const second = await toastOf(SECOND);
			await expect(arrivals(second)).toHaveLength(reduced ? 0 : 1);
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
