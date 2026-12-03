import { UserSquareIcon, ArrowLeftIcon, MicrophoneIcon } from '@autoguru/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useEffect, useState, type ComponentProps } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { Box } from '../Box/Box';
import { Field } from '../Field/Field';
import { FlexInline } from '../Flex/FlexInline';
import { FlexStack } from '../Flex/FlexStack';
import { Heading } from '../Heading/Heading';
import { Icon } from '../Icon/Icon';
import { OverdriveProvider } from '../OverdriveProvider';
import type { ColorOverrides } from '../OverdriveProvider/useColorOverrides';
import { EAlignment } from '../Positioner/alignment';
import { Text } from '../Text/Text';
import { TextAreaInput } from '../TextAreaInput/TextAreaInput';
import { Tooltip } from '../Tooltip/Tooltip';

import { Button, type ButtonProps } from './Button';
import type { ButtonAppearance } from './Button.css';

const meta: Meta<typeof Button> = {
	title: 'Primitives/Buttons',
	tags: ['polymorphic'],
	component: Button,
	args: {
		as: 'button',
		appearance: undefined,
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
		appearance: {
			options: [undefined, 'solid', 'outlined', 'ghost'],
			control: { type: 'select' },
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

/* -------------------------------------------------------------------------
 * The DS-2026 `appearance` matrix
 * ---------------------------------------------------------------------- */

interface AppearanceRow {
	label: string;
	variant: NonNullable<ButtonProps['variant']>;
	appearance: NonNullable<ButtonAppearance>;
}

/** The six combinations the 2026 design draws. */
const APPEARANCES: AppearanceRow[] = [
	{ label: 'Primary solid', variant: 'primary', appearance: 'solid' },
	{ label: 'Primary outlined', variant: 'primary', appearance: 'outlined' },
	{ label: 'Critical solid', variant: 'danger', appearance: 'solid' },
	{ label: 'Critical outlined', variant: 'danger', appearance: 'outlined' },
	{
		label: 'Secondary outlined',
		variant: 'secondary',
		appearance: 'outlined',
	},
	{ label: 'Secondary ghost', variant: 'secondary', appearance: 'ghost' },
];

const APPEARANCE_SIZES: Array<NonNullable<ButtonProps['size']>> = [
	'medium',
	'small',
	'xsmall',
];

/**
 * `:hover` and `:active` cannot be set from an arg, so those columns render
 * the button onto an element carrying `data-hover` or `data-pressed`, the
 * attributes the appearance selectors also match.
 */
const APPEARANCE_STATES: Array<{
	label: string;
	props: Partial<ButtonProps>;
	iconOnly?: boolean;
}> = [
	{ label: 'Default', props: {} },
	{ label: 'Hover', props: { as: <button data-hover="" /> } },
	{ label: 'Pressed', props: { as: <button data-pressed="" /> } },
	{ label: 'Disabled', props: { disabled: true } },
	{ label: 'Loading', props: { isLoading: true } },
	{ label: 'Rounded', props: { rounded: true } },
	{ label: 'Icon only', props: { 'aria-label': 'Account' }, iconOnly: true },
];

const matrixGrid = {
	display: 'grid',
	gridTemplateColumns: `max-content repeat(${APPEARANCE_STATES.length}, max-content)`,
	gap: '12px 16px',
	alignItems: 'center',
} as const;

const AppearanceMatrix = ({ rows }: { rows: AppearanceRow[] }) => (
	<FlexStack gap="6">
		{rows.map(({ label, variant, appearance }) => (
			<FlexStack gap="3" key={label}>
				<Heading as="h3" size="4">
					{label}
				</Heading>
				<div style={matrixGrid}>
					<span />
					{APPEARANCE_STATES.map((state) => (
						<Text size="2" colour="light" key={state.label}>
							{state.label}
						</Text>
					))}
					{APPEARANCE_SIZES.map((size) => (
						<React.Fragment key={size}>
							<Text size="2" colour="light">
								{size}
							</Text>
							{APPEARANCE_STATES.map((state) => (
								<Button
									key={state.label}
									appearance={appearance}
									size={size}
									variant={variant}
									withDoubleClicks
									{...state.props}
								>
									{state.iconOnly ? (
										<Icon icon={UserSquareIcon} />
									) : (
										<>
											<Icon icon={UserSquareIcon} />
											Button
										</>
									)}
								</Button>
							))}
						</React.Fragment>
					))}
				</div>
			</FlexStack>
		))}
	</FlexStack>
);

/**
 * The 2026 design, opted into with `appearance`: every combination the design
 * draws, at every size, in every state.
 *
 * Colour comes from the `color.button.*` tokens. Medium stays 48px so it
 * lines up with inputs; small is 36px and xsmall 28px. Disabled keeps the
 * same 30% fade as the established buttons. Every story above leaves
 * `appearance` unset and is unaffected.
 */
export const Appearances: Story = {
	parameters: { controls: { disable: true } },
	render: () => <AppearanceMatrix rows={APPEARANCES} />,
};

const APPEARANCE_BRANDS: Array<{
	name: string;
	overrides?: Partial<ColorOverrides>;
}> = [
	{ name: 'No branding' },
	{
		name: 'Dark brand, white label',
		overrides: { primaryBackground: '#6d39a8' },
	},
	{
		name: 'Light brand, dark label',
		overrides: { primaryBackground: '#e5bc01' },
	},
];

/**
 * A tenant brand reaches the primary rows through `OverdriveProvider`'s
 * `colorOverrides`; critical and secondary are fixed by design. The label is
 * derived for contrast against the brand, hover and pressed deepen from it
 * only as far as the label still reads at 4.5:1, and the loading spinner
 * takes the label colour.
 */
export const AppearancesBranded: Story = {
	parameters: { controls: { disable: true } },
	render: () => (
		<FlexStack gap="8">
			{APPEARANCE_BRANDS.map(({ name, overrides }) => (
				<OverdriveProvider colorOverrides={overrides} key={name}>
					<FlexStack gap="3">
						<Heading as="h2" size="5">
							{name}
						</Heading>
						<AppearanceMatrix rows={APPEARANCES.slice(0, 2)} />
					</FlexStack>
				</OverdriveProvider>
			))}
		</FlexStack>
	),
};

type DictationState = 'idle' | 'listening' | 'processing';

const ARIA_PRESSED = 'aria-pressed';
const DICTATE = 'Dictate';
/** How long the stories pretend to transcribe for. */
const PROCESSING_MS = 600;

/** What the toggle is doing, said next to it while it is on or working. */
const DICTATION_STATUS: Record<Exclude<DictationState, 'idle'>, string> = {
	listening: 'Listening…',
	processing: 'Transcribing…',
};
const DICTATION_HINT = 'Dictate instead of typing';

interface DictationToggleProps extends Pick<ButtonProps, 'onClick'> {
	/** The state the toggle starts in. */
	initialState?: DictationState;
	/** Called with each new state, so a story can show it as text. */
	onStateChange?: (state: DictationState) => void;
}

/**
 * The dictation toggle the stories below share: `secondary` when off,
 * `primary` with `aria-pressed` true when on, `isLoading` while it works.
 */
const DictationToggle = ({
	initialState = 'idle',
	onClick,
	onStateChange,
}: DictationToggleProps) => {
	const [state, setState] = useState<DictationState>(initialState);
	const isListening = state === 'listening';

	useEffect(() => {
		onStateChange?.(state);
		if (state !== 'processing') return;
		const timer = setTimeout(() => setState('idle'), PROCESSING_MS);
		return () => clearTimeout(timer);
	}, [onStateChange, state]);

	return (
		<Tooltip label={DICTATE} alignment={EAlignment.TOP}>
			<Button
				aria-label={DICTATE}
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
		</Tooltip>
	);
};

const TOGGLE_STATES: ReadonlyArray<{
	name: string;
	detail: string;
	/** Shown on hover and focus; the name, unless there is a reason to give. */
	tooltip?: string;
	props: Partial<ButtonProps>;
}> = [
	{
		name: 'Off',
		detail: 'Not pressed: aria-pressed is false and the variant is secondary.',
		props: { [ARIA_PRESSED]: false },
	},
	{
		name: 'On',
		detail: 'Pressed: aria-pressed is true and the variant is primary.',
		props: { [ARIA_PRESSED]: true, variant: 'primary' },
	},
	{
		name: 'Working',
		detail: 'Busy: isLoading is set, so a spinner replaces the icon and the button can’t be pressed.',
		props: { [ARIA_PRESSED]: false, isLoading: true },
	},
	{
		name: 'Unavailable',
		detail: 'Can’t be used here: disabled is set, and the tooltip says why.',
		tooltip: 'Dictation isn’t available in this browser',
		props: { [ARIA_PRESSED]: false, disabled: true },
	},
];

/**
 * A toggle button is a `Button` with `aria-pressed`: one action that stays
 * on, such as dictation or mute. To pick one of several options use
 * `ToggleButtons`, and for a filter use `FilterChip`.
 *
 * `Button` draws no pressed style of its own, so change `variant` with the
 * state: `secondary` when off and `primary` when on. `isLoading` covers the
 * wait after a press and `disabled` the case where the feature can't be used.
 *
 * Keep the name the same whether pressed or not; only the pressed state
 * changes. While `isLoading`, Button's own loading label takes over. An
 * icon-only toggle needs an `aria-label`, and a `Tooltip` to show that name
 * to people who can see the button. On a disabled toggle the tooltip says why
 * it can't be used.
 */
export const ToggleStates: Story = {
	parameters: { controls: { disable: true } },
	render: () => (
		<Box maxWidth="small">
			<FlexStack gap="4">
				{TOGGLE_STATES.map(({ name, detail, tooltip, props }) => (
					<FlexInline key={name} gap="4" justify="start" noWrap>
						{/* the button keeps its size beside long text */}
						<Box flexShrink="0">
							<Tooltip
								label={tooltip ?? DICTATE}
								alignment={EAlignment.TOP}
								// a button that can't be pressed takes no hover or focus
								wrapper={Boolean(
									props.disabled || props.isLoading,
								)}
							>
								<Button
									aria-label={DICTATE}
									withDoubleClicks
									{...props}
								>
									<Icon icon={MicrophoneIcon} />
								</Button>
							</Tooltip>
						</Box>
						<FlexStack gap="1">
							<Text weight="semiBold" color="primary">
								{name}
							</Text>
							<Text size="3" color="secondary">
								{detail}
							</Text>
						</FlexStack>
					</FlexInline>
				))}
			</FlexStack>
		</Box>
	),
};

const NOTE_ID = 'toggle-in-a-form-note';

const DictatedNote = ({ onClick }: Pick<ButtonProps, 'onClick'>) => {
	const [state, setState] = useState<DictationState>('listening');

	return (
		<Box
			maxWidth="small"
			padding="5"
			borderColor="default"
			borderWidth="1"
			borderRadius="md"
			backgroundColor="default"
		>
			<FlexStack gap="5">
				<Heading as="h3" size="5">
					Add a note
				</Heading>
				<FlexStack gap="3">
					<Field label="Note for the mechanic" htmlFor={NOTE_ID}>
						<TextAreaInput
							id={NOTE_ID}
							name="note"
							placeholder=""
							notch={false}
							value="There's a grinding noise from the front left wheel when braking at low speed"
						/>
					</Field>
					<FlexInline gap="3" justify="center" noWrap>
						<DictationToggle
							initialState="listening"
							onClick={onClick}
							onStateChange={setState}
						/>
						{state === 'idle' && (
							<Text size="3" color="secondary">
								{DICTATION_HINT}
							</Text>
						)}
						{/* only what the toggle is doing is announced, not the hint */}
						<div role="status">
							{state !== 'idle' && (
								<Text size="3" color="secondary">
									{DICTATION_STATUS[state]}
								</Text>
							)}
						</div>
					</FlexInline>
				</FlexStack>
				<FlexInline align="end">
					<Button>Save note</Button>
				</FlexInline>
			</FlexStack>
		</Box>
	);
};

/**
 * The toggle in use: dictating a note. It starts on, so the pressed state
 * shows under the field, and the text next to it says what the toggle is
 * doing. Press it to stop; it works for a moment, then goes back
 * to off.
 *
 * A pressed toggle borrows the `primary` look. Keep text beside it that says
 * what is on, so it can't be taken for the form's main action.
 */
export const ToggleInAForm: Story = {
	parameters: { controls: { disable: true } },
	render: ({ onClick }) => <DictatedNote onClick={onClick} />,
};

// Test-only: checks the toggle through a full press cycle; the states are
// shown in Toggle States and Toggle In A Form.
export const ToggleInteractionTest: Story = {
	tags: ['test', '!autodocs', 'skip-themes'],
	parameters: { controls: { disable: true } },
	render: ({ onClick }) => (
		// room above the toggle for its tooltip
		<Box paddingTop="9">
			<DictationToggle onClick={onClick} />
		</Box>
	),
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const button = canvas.getAllByRole('button')[0];

		await step('Idle: not pressed', async () => {
			await expect(button).toHaveAccessibleName(DICTATE);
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
			await expect(button).toHaveAccessibleName(DICTATE);
			await expect(button).toHaveAttribute(ARIA_PRESSED, 'false');
		});
	},
};
