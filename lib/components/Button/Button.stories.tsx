import { UserSquareIcon, ArrowLeftIcon, MicrophoneIcon } from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useEffect, useState, type ComponentProps } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { Box } from '../Box/Box';
import { FlexInline } from '../Flex/FlexInline';
import { Icon } from '../Icon/Icon';

import { Button, type ButtonProps } from './Button';

const meta: Meta<typeof Button> = {
	title: 'Primitives/Buttons',
	tags: ['polymorphic'],
	component: Button,
	args: {
		as: 'button',
		variant: 'secondary',
		size: 'medium',
		minimal: false,
		outlined: false,
		rounded: false,
		isFullWidth: false,
		isLoading: false,
		disabled: false,
		withDoubleClicks: false,
		children: undefined,
		localeText: undefined,
		testId: 'storybook-button',
		onClick: fn(),
	},
	argTypes: {
		as: {
			options: ['button', 'a'],
		},
	},
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Standard: Story = {
	args: {
		children: 'Login',
	},
};

/**
 * Example of a the extra small rounded button with a back arrow icon
 */
export const ExtraSmall: Story = {
	args: {
		children: (
			<>
				<Icon icon={ArrowLeftIcon} />
				Change car
			</>
		),
		size: 'xsmall',
		rounded: true,
	},
};

const TemplateMulti = ({
	children,
	onClick,
	outlined,
	variant,
}: ComponentProps<typeof Button>) => (
	<>
		{['medium', 'small'].map((size) => {
			const args = {
				children,
				onClick,
				outlined,
				size: size as ButtonProps['size'],
				variant,
			};

			return (
				<>
					<Box
						textAlign="right"
						style={{ textTransform: 'capitalize' }}
					>
						{size}
					</Box>
					<FlexInline gap="3">
						<Button {...args}>Login</Button>
						<Button {...args}>
							<Icon icon={UserSquareIcon} />
							Login
						</Button>

						<Button {...args} aria-label="login">
							<Icon icon={UserSquareIcon} />
						</Button>

						<Button rounded {...args} aria-label="login">
							<Icon icon={UserSquareIcon} />
						</Button>

						<Button isLoading {...args}>
							A very very very long button Label
						</Button>

						<Button disabled {...args}>
							Login
						</Button>
					</FlexInline>
					<div>
						<Button isFullWidth {...args}>
							Full Width
						</Button>
					</div>
					<FlexInline gap="3">
						<Button minimal {...args}>
							Login
						</Button>

						<Button minimal {...args}>
							<Icon icon={UserSquareIcon} />
							Login
						</Button>

						<Button minimal {...args} aria-label="login">
							<Icon icon={UserSquareIcon} />
						</Button>

						<Button minimal rounded {...args}>
							1
						</Button>

						<Button minimal rounded {...args} aria-label="login">
							<Icon icon={UserSquareIcon} />1
						</Button>
						<Button minimal rounded {...args} aria-label="login">
							<Icon icon={UserSquareIcon} />
						</Button>

						<Button minimal isLoading {...args}>
							Login
						</Button>

						<Button minimal disabled {...args}>
							Login
						</Button>
					</FlexInline>
				</>
			);
		})}
	</>
);

export const PrimarySet: Story = {
	decorators: [
		(Story) => (
			<div
				style={{
					display: 'grid',
					gridGap: '12px',
					gridAutoFlow: 'row dense',
				}}
			>
				<Story />
			</div>
		),
	],
	args: {
		variant: 'primary',
	},
	render: TemplateMulti,
};

export const SecondarySet: Story = {
	decorators: PrimarySet.decorators,
	args: {
		variant: 'secondary',
	},
	render: TemplateMulti,
};

export const InformationSet: Story = {
	decorators: PrimarySet.decorators,
	args: {
		variant: 'information',
	},
	render: TemplateMulti,
};

export const WarningSet: Story = {
	decorators: PrimarySet.decorators,
	args: {
		variant: 'warning',
	},
	render: TemplateMulti,
};

export const SuccessSet: Story = {
	decorators: PrimarySet.decorators,
	args: {
		variant: 'success',
	},
	render: TemplateMulti,
};

/**
 * The outlined primary button — transparent fill, brand border, brand label.
 *
 * Its colours come from the `color.button.primary.outlined.*` tokens, which a
 * tenant re-brands at runtime through `OverdriveProvider`'s `colorOverrides`.
 * The `minimal` rows below show `minimal` correctly winning over `outlined`.
 */
export const PrimaryOutlinedSet: Story = {
	decorators: PrimarySet.decorators,
	args: {
		variant: 'primary',
		outlined: true,
	},
	render: TemplateMulti,
};

type DictationState = 'idle' | 'listening' | 'processing';

const ARIA_PRESSED = 'aria-pressed';

const MicrophoneToggle = ({ onClick }: Pick<ButtonProps, 'onClick'>) => {
	const [state, setState] = useState<DictationState>('idle');
	const isListening = state === 'listening';

	useEffect(() => {
		if (state !== 'processing') return;
		const timer = setTimeout(() => setState('idle'), 2000);
		return () => clearTimeout(timer);
	}, [state]);

	return (
		<Button
			aria-label="Dictate"
			aria-pressed={isListening}
			isLoading={state === 'processing'}
			variant={isListening ? 'primary' : 'secondary'}
			// a toggle must accept a quick second press to stop listening
			withDoubleClicks
			onClick={(event) => {
				onClick?.(event);
				setState(isListening ? 'processing' : 'listening');
			}}
		>
			<Icon icon={MicrophoneIcon} />
		</Button>
	);
};

/**
 * A toggle button built from `Button` and `aria-pressed`: an icon-only
 * microphone for dictation. It is `secondary` when idle, `primary` with
 * `aria-pressed` true while listening, and `isLoading` while processing.
 * The name stays "Dictate" whether pressed or not; only the pressed state
 * changes. While processing, Button's own loading label takes over, and
 * `isLoading` disables the button, so keyboard focus leaves it; return focus
 * in your own code if the toggle must keep it.
 */
export const MicrophoneToggleButton: Story = {
	parameters: { controls: { disable: true } },
	render: ({ onClick }) => <MicrophoneToggle onClick={onClick} />,
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const button = canvas.getAllByRole('button')[0];

		await step('Idle: not pressed', async () => {
			await expect(button).toHaveAccessibleName('Dictate');
			await expect(button).toHaveAttribute(ARIA_PRESSED, 'false');
		});

		await step('Press to start listening', async () => {
			await userEvent.click(button);
			await expect(args.onClick).toHaveBeenCalledTimes(1);
			await expect(button).toHaveAttribute(ARIA_PRESSED, 'true');
		});

		await step('Press again to stop listening', async () => {
			await userEvent.click(button);
			await expect(args.onClick).toHaveBeenCalledTimes(2);
			await expect(button).toHaveAttribute(ARIA_PRESSED, 'false');
			await expect(button).toHaveAttribute('data-loading');
			await expect(button).toBeDisabled();
		});

		await step('Returns to idle after processing', async () => {
			await waitFor(
				() => expect(button).not.toHaveAttribute('data-loading'),
				{ timeout: 3000 },
			);
			await expect(button).toHaveAccessibleName('Dictate');
			await expect(button).toHaveAttribute(ARIA_PRESSED, 'false');
		});
	},
};
