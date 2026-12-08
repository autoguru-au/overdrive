import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import React, { type ComponentProps, useState } from 'react';
import { action } from 'storybook/actions';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { useModalOpenState } from '../../stories/helpers';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { ModalFooter } from '../ModalFooter/ModalFooter';
import { Text } from '../Text/Text';
import { TextInput } from '../TextInput/TextInput';

import { StandardModal } from './StandardModal';

const meta = {
	title: 'Components/Modal: Standard with Title',
	tags: ['skip-themes'],
	component: StandardModal,
	argTypes: {
		children: { control: false },
	},
	render: ({ isOpen, onRequestClose, ...args }) => (
		<StandardModal
			{...args}
			{...useModalOpenState(isOpen, onRequestClose)}
		/>
	),
} satisfies Meta<typeof StandardModal>;

export default meta;
type Story = StoryObj<typeof meta>;

const withPageBackground: Decorator = (Story) => (
	<div style={{ minHeight: '880px' }}>
		<Story />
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
	</div>
);

export const Standard: Story = {
	args: {
		title: 'Title',
		isOpen: true,
		onRequestClose: action('onChange'),
		children: (
			<Box padding="7">
				<Text size="p1" color="secondary">
					Lorem ipsum dolor sit amet, consectetur adipiscing elit.
					Duis convallis neque a laoreet maximus. Vestibulum hendrerit
					quam at mi venenatis faucibus at vel nisi. In ut risus et
					ipsum tincidunt tempor. Suspendisse potenti. Praesent
					faucibus posuere risus, at congue mauris porttitor ut. Donec
					sit amet elit vitae purus dictum aliquet quis ut ligula.
					Orci varius natoque penatibus et magnis dis parturient
					montes, nascetur ridiculus mus. Vestibulum dui sapien,
					porttitor ac erat vel, malesuada rutrum mauris. Nam arcu
					tellus, pretium ut aliquet eget, ultrices vel est. Maecenas
					dapibus volutpat eros a volutpat.
				</Text>
				<br />
				<Text size="p1" color="secondary">
					Sed ante dui, sagittis sit amet tortor nec, egestas
					tincidunt mauris. Phasellus sed felis arcu. Etiam sit amet
					pharetra risus, a posuere magna. Pellentesque finibus arcu
					vitae orci luctus sagittis. Proin porta metus ut dapibus
					pharetra. Sed interdum mi et tristique aliquam. Curabitur
					finibus at dolor eu fermentum. Cras diam mauris, malesuada
					quis lacinia eu, porttitor at lectus. Duis pellentesque ante
					eget efficitur lacinia. Vivamus ornare venenatis tortor
					euismod imperdiet.
				</Text>
				<br />
				<Text size="p1" color="secondary">
					Nulla condimentum iaculis nisi, quis lobortis ligula. Nulla
					tempus semper velit, id ullamcorper orci molestie vel. Sed
					maximus nisi ac risus malesuada, quis varius purus interdum.
					Donec volutpat dolor in euismod hendrerit. Integer posuere
					tortor sit amet turpis viverra euismod. Mauris scelerisque
					ex diam, eget sodales erat accumsan vel. Etiam interdum odio
					a tortor fermentum, molestie interdum tellus bibendum.
					Vivamus vitae pulvinar ante. Aenean convallis aliquam velit
					congue ultricies. Aenean vel blandit erat. Mauris quis
					auctor nibh. Morbi dui ipsum, lobortis non nisi vitae,
					convallis pulvinar nunc.
				</Text>
				<br />
				<Text size="p1" color="secondary">
					Morbi mollis massa in eros tempus, ut venenatis ligula
					posuere. Nam ut ante lectus. Integer congue risus arcu, et
					ornare odio hendrerit eu. Mauris arcu ligula, interdum vitae
					consectetur vitae, volutpat a elit. Nulla luctus faucibus
					ipsum vitae maximus. Quisque in est nec libero commodo
					egestas. Donec faucibus, felis eget euismod facilisis, urna
					tortor molestie ex, eu eleifend leo tellus vel ligula.
					Mauris et urna massa. Integer ultrices massa commodo
					eleifend facilisis. Vestibulum dapibus magna cursus metus
					pellentesque tempor. Donec blandit elementum feugiat. Sed
					nec congue est.
				</Text>
				<br />
				<Text size="p1" color="secondary">
					Nulla quam magna, aliquet et odio non, porta condimentum
					tellus. Maecenas fringilla sodales erat eu facilisis. Nunc
					rutrum purus quis diam tempus laoreet. Fusce gravida arcu et
					lectus ultricies suscipit. Quisque sagittis tempus diam,
					malesuada posuere lorem sagittis et. Duis eget eros nibh.
					Aenean at augue tincidunt nunc consequat porta.
				</Text>
				<br />
				<Text size="p1" color="secondary">
					Nunc ac congue lacus, ac vulputate lectus. Suspendisse vel
					malesuada tellus. In nec fringilla elit. Cras vitae metus et
					leo convallis consectetur. Cras quis congue sapien, vitae
					aliquet ante. Integer sed lorem pretium, vestibulum arcu eu,
					imperdiet mauris. Nam blandit pharetra feugiat. Maecenas
					eget ante metus. Vivamus pretium ipsum justo, a faucibus ex
					dictum non. Vestibulum et dui diam.
				</Text>
			</Box>
		),
	},
	decorators: [withPageBackground],
};

const shortBody = (
	<Box padding="7">
		<Text size="p1" color="secondary">
			Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
			convallis neque a laoreet maximus.
		</Text>
	</Box>
);

type WithFooterArgs = ComponentProps<typeof StandardModal> & {
	buttonCount: 1 | 2;
};

/**
 * The `footer` prop pins its content to the bottom of the modal with a 1px
 * top divider. The body area above scrolls; the footer stays put.
 * `ModalFooter` is the locked-down footer for it: one primary action and an
 * optional secondary action, with variant, size and ordering fixed so every
 * modal footer looks the same. Use the `buttonCount` control to preview one
 * or two buttons.
 */
export const WithFooterActions: StoryObj<WithFooterArgs> = {
	args: {
		title: 'Add asset',
		isOpen: true,
		onRequestClose: action('onRequestClose'),
		children: shortBody,
		buttonCount: 2,
	},
	argTypes: {
		buttonCount: {
			control: { type: 'inline-radio' },
			options: [1, 2],
		},
		footer: { control: false },
		children: { control: false },
	},
	render: ({ buttonCount, isOpen, onRequestClose, ...args }) => (
		<StandardModal
			{...args}
			{...useModalOpenState(isOpen, onRequestClose)}
			footer={
				<ModalFooter
					primaryLabel="Confirm"
					onPrimaryClick={action('confirm')}
					secondaryLabel={buttonCount >= 2 ? 'Cancel' : undefined}
					onSecondaryClick={action('cancel')}
				/>
			}
		/>
	),
	decorators: [withPageBackground],
};

const germanLabels = { close: 'Dialogfenster schließen' };

const germanBody = (
	<Box padding="7">
		<Text size="p1" color="secondary">
			Das Fahrzeug wurde zu Ihrer Flotte hinzugefügt.
		</Text>
	</Box>
);

const japaneseLabels = { close: 'ダイアログを閉じる' };

/**
 * `lang` replaces the one label the modal owns: the accessible name of the
 * close button in the header. It is not visible text.
 */
export const TranslatedLabels: Story = {
	args: {
		title: 'Fahrzeug hinzugefügt',
		isOpen: true,
		onRequestClose: action('onRequestClose'),
		children: germanBody,
		lang: germanLabels,
	},
	decorators: [withPageBackground],
};

type LabelSwitchArgs = ComponentProps<typeof StandardModal> & {
	switchLabel: string;
};

const LabelSwitchingModal = ({
	switchLabel,
	lang,
	isOpen,
	onRequestClose,
	...args
}: LabelSwitchArgs) => {
	const [translated, setTranslated] = useState(false);

	return (
		<StandardModal
			{...args}
			{...useModalOpenState(isOpen, onRequestClose)}
			lang={translated ? lang : undefined}
		>
			<Box padding="7">
				<Button onClick={() => setTranslated((value) => !value)}>
					{switchLabel}
				</Button>
			</Box>
		</StandardModal>
	);
};

const nextFrame = () =>
	new Promise<void>((resolve) => {
		requestAnimationFrame(() => resolve());
	});

/**
 * An element's box once it has held still for three frames in a row, so the
 * open transition is over.
 */
const settledBox = async (
	element: HTMLElement,
	previous = '',
	stillFrames = 0,
): Promise<string> => {
	if (stillFrames === 3) return previous;

	await nextFrame();

	const { left, top, width, height } = element.getBoundingClientRect();
	const current = [left, top, width, height].join(' ');

	return settledBox(
		element,
		current,
		current === previous ? stillFrames + 1 : 0,
	);
};

/**
 * The button in the body switches the modal between its English default and
 * the labels in `lang`, so one modal can be measured in both states.
 */
export const TranslatedLabelsInteractionTest: StoryObj<LabelSwitchArgs> = {
	args: {
		title: '車両を追加',
		isOpen: true,
		onRequestClose: fn(),
		lang: japaneseLabels,
		switchLabel: 'ラベルを切り替える',
	},
	argTypes: {
		children: { control: false },
	},
	// Out of Chromatic and theme runs: `TranslatedLabels` already snapshots the
	// translated labels, and this play function checks names and box sizes,
	// which no theme changes.
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { chromatic: { disableSnapshot: true } },
	render: (args) => <LabelSwitchingModal {...args} />,
	play: async ({ args, step }) => {
		const body = within(document.body);
		const [dialog] = await body.findAllByRole('dialog');
		const closeButton = within(dialog).getAllByRole('button', {
			name: 'close',
		})[0];

		await waitFor(async () => {
			await expect(dialog).toBeVisible();
		});

		const dialogBox = await settledBox(dialog);
		const closeButtonBox = await settledBox(closeButton);

		await step('the close button takes its name from lang', async () => {
			await userEvent.click(
				within(dialog).getAllByRole('button', {
					name: args.switchLabel,
				})[0],
			);

			await expect(
				within(dialog).getAllByRole('button', {
					name: japaneseLabels.close,
				})[0],
			).toBe(closeButton);
		});

		await step('switching labels leaves the box unchanged', async () => {
			await expect(await settledBox(dialog)).toBe(dialogBox);
			await expect(await settledBox(closeButton)).toBe(closeButtonBox);
		});

		await step('the translated close button closes the modal', async () => {
			await userEvent.click(closeButton);

			await expect(args.onRequestClose).toHaveBeenCalledWith('button');
			await waitFor(async () => {
				await expect(
					body.queryByRole('dialog'),
				).not.toBeInTheDocument();
			});
		});
	},
};

/**
 * Opening the modal moves focus into it, to the first tabbable element: the
 * close button in the header. Closing it returns focus to the button that
 * opened it.
 */
export const FocusInteractionTest: Story = {
	args: {
		title: 'Find an asset',
		isOpen: false,
		onRequestClose: fn(),
		children: shortBody,
	},
	// Out of Chromatic: `Standard` already snapshots the open modal, and this
	// play function checks where focus goes, not how anything looks. Theme
	// runs are already skipped by the meta's `skip-themes` tag.
	tags: ['test', '!autodocs'],
	parameters: { chromatic: { disableSnapshot: true } },
	render: ({ isOpen, onRequestClose, ...args }) => {
		const [open, setOpen] = useState(isOpen);

		return (
			<>
				<Button onClick={() => setOpen(true)}>Open modal</Button>
				<StandardModal
					{...args}
					isOpen={open}
					onRequestClose={(reason) => {
						onRequestClose?.(reason);
						setOpen(false);
					}}
				/>
			</>
		);
	},
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const trigger = canvas.getAllByRole('button', {
			name: 'Open modal',
		})[0];

		await step('opening moves focus to the close button', async () => {
			await userEvent.click(trigger);
			const [dialog] = await body.findAllByRole('dialog');

			await waitFor(async () => {
				await expect(
					within(dialog).getAllByRole('button', { name: 'close' })[0],
				).toHaveFocus();
			});
		});

		await step(
			'Escape closes it and focus returns to the trigger',
			async () => {
				await userEvent.keyboard('{Escape}');

				await waitFor(async () => {
					await expect(
						body.queryByRole('dialog'),
					).not.toBeInTheDocument();
				});
				await waitFor(async () => {
					await expect(trigger).toHaveFocus();
				});
			},
		);
	},
};

/**
 * A field given `autoFocus`, or any focusable element marked
 * `data-autofocus`, takes focus when the modal opens instead of the close
 * button.
 */
export const InitialFocus: Story = {
	args: {
		title: 'Register an asset',
		isOpen: true,
		onRequestClose: action('onRequestClose'),
		children: (
			<Box padding="7">
				<TextInput
					name="registration"
					placeholder="Registration"
					autoFocus
				/>
			</Box>
		),
	},
	decorators: [withPageBackground],
	play: async () => {
		const [dialog] = await within(document.body).findAllByRole('dialog');

		await waitFor(async () => {
			await expect(
				within(dialog).getAllByRole('textbox')[0],
			).toHaveFocus();
		});
	},
};
