import type { Meta, StoryObj } from '@storybook/react-vite';
import * as React from 'react';
import { useState } from 'react';
import { action } from 'storybook/actions';
import { expect, fn, waitFor, within } from 'storybook/test';

import { useModalOpenState } from '../../stories/helpers';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Text } from '../Text/Text';

import { Modal } from './Modal';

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

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const OPEN_LABEL = 'Open the modal';

/**
 * Whether the page has switched every transition off, as the visual capture
 * does: there nothing fades. It asks a probe of its own, so a modal that
 * drops its transition still fails.
 */
const transitionsOff = () => {
	const probe = document.createElement('div');
	probe.style.transition = 'opacity 1s';
	document.body.append(probe);
	const off = getComputedStyle(probe).transitionProperty === 'none';
	probe.remove();
	return off;
};

const OpenOnClick = (args: React.ComponentProps<typeof Modal>) => {
	const [isOpen, setIsOpen] = useState(false);
	return (
		<>
			<Button withDoubleClicks onClick={() => setIsOpen(true)}>
				{OPEN_LABEL}
			</Button>
			<Modal
				{...args}
				isOpen={isOpen}
				onRequestClose={() => setIsOpen(false)}
			/>
		</>
	);
};

/**
 * The entrance: the backdrop fades in from clear with the dialog, and the
 * dialog grows from just below its size. A reader who has asked for less
 * motion gets the fades without the growth.
 */
export const EntranceTest: Story = {
	// Out of Chromatic and the theme matrix: it asserts on transition events
	// mid-flight and has no stable visual state to capture.
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { chromatic: { disable: true } },
	args: {
		children: <ModalContent />,
	},
	render: (args) => <OpenOnClick {...args} />,
	play: async ({ canvasElement, userEvent, step }) => {
		const reduced = globalThis.matchMedia(REDUCED_MOTION).matches;
		const off = transitionsOff();
		const started: {
			property: string;
			target: EventTarget | null;
			from?: string;
		}[] = [];
		const record = (event: TransitionEvent) => {
			const target = event.target as Element;
			// Where it starts from, read while it runs.
			const transition = target
				.getAnimations()
				.find(
					(animation): animation is CSSTransition =>
						animation instanceof CSSTransition &&
						animation.transitionProperty === event.propertyName,
				);
			const [first] =
				(
					transition?.effect as KeyframeEffect | undefined
				)?.getKeyframes() ?? [];
			started.push({
				property: event.propertyName,
				target,
				from: first?.[event.propertyName] as string | undefined,
			});
		};
		document.addEventListener('transitionrun', record);

		try {
			await userEvent.click(
				within(canvasElement).getAllByRole('button', {
					name: OPEN_LABEL,
				})[0],
			);
			const portal = within(document.body);
			const [dialog] = await portal.findAllByRole('presentation');
			const backdrop = dialog.previousElementSibling as HTMLElement;

			const propertiesOf = (target: Element) =>
				started
					.filter((entry) => entry.target === target)
					.map(({ property }) => property)
					.toSorted();

			await step(
				off
					? 'the backdrop appears without a transition'
					: 'the backdrop fades in from clear',
				async () => {
					await waitFor(() =>
						expect(propertiesOf(backdrop)).toEqual(
							off ? [] : ['opacity'],
						),
					);
					if (!off)
						await expect(
							started.find(({ target }) => target === backdrop)
								?.from,
						).toBe('0');
				},
			);

			let dialogStep = 'the dialog fades in as it grows to size';
			let expected = ['opacity', 'transform'];
			if (off) {
				dialogStep = 'the dialog appears without a transition';
				expected = [];
			} else if (reduced) {
				dialogStep = 'the dialog fades in, without growing';
				expected = ['opacity'];
			}
			await step(dialogStep, async () => {
				await waitFor(() =>
					expect(propertiesOf(dialog)).toEqual(expected),
				);
			});

			await step('both come to rest at full strength', async () => {
				await Promise.all(
					[backdrop, dialog]
						.flatMap((element) => element.getAnimations())
						.map(({ finished }) => finished),
				);
				// With transitions off there is nothing to wait for, so wait
				// for the open state itself.
				await waitFor(() => {
					expect(getComputedStyle(backdrop).opacity).toBe('0.75');
					expect(getComputedStyle(dialog).opacity).toBe('1');
					expect(getComputedStyle(dialog).transform).toBe('none');
				});
			});
		} finally {
			document.removeEventListener('transitionrun', record);
		}
	},
};
