import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { type ComponentProps, useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Button } from '../Button/Button';
import { FlexStack } from '../Flex/FlexStack';
import { NumberInput } from '../NumberInput/NumberInput';
import { SelectInput } from '../SelectInput/SelectInput';
import { TextAreaInput } from '../TextAreaInput/TextAreaInput';
import { TextInput } from '../TextInput/TextInput';

import { Field, type FieldProps } from './Field';

const GUIDE = `
\`Field\` puts a label, and optionally a description, **above** a form control.
Overdrive's inputs draw their label inside the border; with \`notch={false}\`
they draw none at all, and \`Field\` supplies it.

It owns two lines and nothing else:

- **Label** — a native \`<label>\` tied to the control by \`htmlFor\`, so a
  click on it focuses the control and it becomes the control's accessible name.
- **Description** — persistent helper text, rendered with the id
  \`\${htmlFor}-description\`. Pass that id to the control's
  \`aria-describedby\`. An empty string holds its line open while the copy
  loads.

Validation stays on the control. Hint and error text go through the input's own
\`hintText\`, with \`reserveHintSpace\` holding the line open, so there is one
source of validation layout and nothing moves when an error appears.

\`Field\` holds no text of its own: every string arrives through props, already
translated.
`;

/** The id `Field` gives its description, for the control's `aria-describedby`. */
const descriptionId = (htmlFor: string) => `${htmlFor}-description`;

const FIELD_SELECTOR = '[data-od-component="field"]';

const EMAIL_LABEL = 'Email address';
const EMAIL_PLACEHOLDER = 'name@example.com';
const EMAIL_DESCRIPTION = 'Booking updates are sent to this address.';

/** A marker for sighted users only; `required` on the control carries the state. */
const DECORATIVE_REQUIRED_MARKER = <span aria-hidden="true">*</span>;

/** The box an element occupies, in a shape `toEqual` can compare. */
const boxOf = (element: Element) => {
	const { x, y, width, height } = element.getBoundingClientRect();
	return { x, y, width, height };
};

const meta = {
	title: 'Forms & Input Fields/Field',
	component: Field,
	// every story pairs a hard-coded `id` with its `htmlFor`, so each renders
	// once: Chromatic's per-theme copies would repeat the ids in one document
	// and tie every label to the first copy's control
	tags: ['new', 'skip-themes'],
	parameters: {
		// accessibility violations fail the story tests rather than warn
		a11y: { test: 'error' },
		docs: {
			description: { component: GUIDE },
		},
	},
	args: {
		label: EMAIL_LABEL,
		htmlFor: 'field-standard',
		children: (
			<TextInput
				id="field-standard"
				name="email"
				type="email"
				placeholder={EMAIL_PLACEHOLDER}
				notch={false}
				reserveHintSpace
			/>
		),
	},
	argTypes: {
		children: { control: false },
		className: { table: { disable: true } },
		testId: { table: { disable: true } },
	},
} satisfies Meta<typeof Field>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * A label above a `TextInput`. The input takes `notch={false}`, which removes
 * its inset label, and an `id` matching the field's `htmlFor`.
 */
export const Standard: Story = {};

const describedEmailField = {
	label: EMAIL_LABEL,
	htmlFor: 'field-described',
	description: EMAIL_DESCRIPTION,
	children: (
		<TextInput
			id="field-described"
			name="email"
			type="email"
			placeholder={EMAIL_PLACEHOLDER}
			notch={false}
			aria-describedby={descriptionId('field-described')}
			reserveHintSpace
		/>
	),
} satisfies FieldProps;

/**
 * The description sits between the label and the control, above the input so an
 * autocomplete list never covers it. The control points at it with
 * `aria-describedby`, so a screen reader reads it after the label and the
 * control's role.
 */
export const WithDescription: Story = { args: describedEmailField };

/**
 * `requiredIndicator` is the caller's translated "required" or "optional"
 * text. It is part of the label, so it is read with the control's name — the
 * only way to say "optional", which has no attribute of its own.
 */
export const WithRequiredIndicator: Story = {
	play: async ({ args, canvasElement, step }) => {
		await step('the indicator is a separate word in the name', async () => {
			const [input] = within(canvasElement).getAllByRole('textbox');
			await expect(input).toHaveAccessibleName(
				`${String(args.label)} ${String(args.requiredIndicator)}`,
			);
		});
	},
	args: {
		htmlFor: 'field-optional',
		requiredIndicator: '(optional)',
		description: EMAIL_DESCRIPTION,
		children: (
			<TextInput
				id="field-optional"
				name="email"
				type="email"
				placeholder={EMAIL_PLACEHOLDER}
				notch={false}
				aria-describedby={descriptionId('field-optional')}
				reserveHintSpace
			/>
		),
	},
};

/**
 * A purely visual marker goes in `aria-hidden`, with `required` on the
 * control carrying the state, so it is announced once rather than twice.
 */
export const WithDecorativeRequiredMarker: Story = {
	play: async ({ args, canvasElement, step }) => {
		await step('the marker stays out of the name', async () => {
			const [input] = within(canvasElement).getAllByRole('textbox');
			await expect(input).toHaveAccessibleName(String(args.label));
			await expect(input).toBeRequired();
		});
	},
	args: {
		htmlFor: 'field-required',
		requiredIndicator: DECORATIVE_REQUIRED_MARKER,
		children: (
			<TextInput
				id="field-required"
				name="email"
				type="email"
				placeholder={EMAIL_PLACEHOLDER}
				notch={false}
				required
				reserveHintSpace
			/>
		),
	},
};

const STATE_OPTIONS = [
	{ value: '', label: 'Choose a state or territory' },
	{ value: 'qld', label: 'Queensland' },
	{ value: 'nsw', label: 'New South Wales' },
	{ value: 'vic', label: 'Victoria' },
] as const;

const selectField = {
	label: 'State or territory',
	htmlFor: 'field-select',
	description: 'Where the vehicle is registered.',
	children: (
		<SelectInput
			id="field-select"
			name="state"
			placeholder=""
			notch={false}
			aria-describedby={descriptionId('field-select')}
			reserveHintSpace
		>
			{STATE_OPTIONS.map(({ value, label }) => (
				<option key={value} value={value}>
					{label}
				</option>
			))}
		</SelectInput>
	),
} satisfies FieldProps;

export const WithSelectInput: Story = { args: selectField };

const textAreaField = {
	label: 'Notes for the workshop',
	htmlFor: 'field-textarea',
	description: 'Describe any noises, warning lights or recent repairs.',
	children: (
		<TextAreaInput
			id="field-textarea"
			name="notes"
			placeholder=""
			notch={false}
			aria-describedby={descriptionId('field-textarea')}
			reserveHintSpace
		/>
	),
} satisfies FieldProps;

export const WithTextAreaInput: Story = { args: textAreaField };

const numberField = {
	label: 'Odometer reading',
	htmlFor: 'field-number',
	description: 'In kilometres, as shown on the dashboard.',
	children: (
		<NumberInput
			id="field-number"
			name="odometer"
			placeholder=""
			notch={false}
			aria-describedby={descriptionId('field-number')}
			reserveHintSpace
		/>
	),
} satisfies FieldProps;

export const WithNumberInput: Story = { args: numberField };

/**
 * Checks that long copy wraps inside the field in a narrow (16rem) column instead
 * of overflowing it.
 */
const longCopyWraps: Story['play'] = async ({ args, canvasElement, step }) => {
	await canvasElement.ownerDocument.fonts.ready;

	const restore = canvasElement.style.inlineSize;
	canvasElement.style.inlineSize = '16rem';

	try {
		const field = canvasElement.querySelector<HTMLElement>(FIELD_SELECTOR)!;
		const [label] = within(canvasElement).getAllByText(String(args.label));

		await step('the label wraps onto more than one line', async () => {
			const oneLine = Number.parseFloat(
				getComputedStyle(label).lineHeight,
			);
			const { height } = label.getBoundingClientRect();
			await expect(height).toBeGreaterThan(oneLine);
			// whole lines only: fallback glyphs do not stretch a line past
			// the line box Field reserves
			await expect(height / oneLine).toBeCloseTo(
				Math.round(height / oneLine),
			);
		});

		await step('nothing overflows the field', async () => {
			await expect(field.scrollWidth).toBeLessThanOrEqual(
				field.clientWidth,
			);
			await expect(
				label.getBoundingClientRect().right,
			).toBeLessThanOrEqual(field.getBoundingClientRect().right);
		});
	} finally {
		canvasElement.style.inlineSize = restore;
	}
};

/**
 * German compounds are long and unbreakable. The label and description wrap,
 * and break inside a word only when the word alone is wider than the field.
 */
export const LongCopyGerman: Story = {
	args: {
		label: 'Kraftfahrzeughaftpflichtversicherungsnummer des Fahrzeughalters',
		htmlFor: 'field-german',
		requiredIndicator: '(Pflichtfeld)',
		description:
			'Die Versicherungsnummer finden Sie in Ihrem Versicherungsschein oder in der elektronischen Versicherungsbestätigung.',
		children: (
			<TextInput
				id="field-german"
				name="insurance"
				placeholder=""
				notch={false}
				aria-describedby={descriptionId('field-german')}
				reserveHintSpace
			/>
		),
	},
	// the narrow viewport is the one where the copy wraps
	parameters: { chromatic: { viewports: [320] } },
	play: longCopyWraps,
};

/** Japanese has no spaces between words, so lines break between characters. */
export const LongCopyJapanese: Story = {
	args: {
		label: '車検証に記載されている車台番号を入力してください',
		htmlFor: 'field-japanese',
		requiredIndicator: '（必須）',
		description:
			'車検証の「車台番号」欄に記載されている英数字を、ハイフンも含めてそのまま入力してください。',
		children: (
			<TextInput
				id="field-japanese"
				name="chassis"
				placeholder=""
				notch={false}
				aria-describedby={descriptionId('field-japanese')}
				reserveHintSpace
			/>
		),
	},
	// the narrow viewport is the one where the copy wraps
	parameters: { chromatic: { viewports: [320] } },
	play: longCopyWraps,
};

/** The four inputs `Field` is built to label, each with the role it exposes. */
const LABELLED_CONTROLS = [
	{ field: describedEmailField, role: 'textbox' },
	{ field: selectField, role: 'combobox' },
	{ field: textAreaField, role: 'textbox' },
	{ field: numberField, role: 'spinbutton' },
] as const;

/**
 * One field for each of `TextInput`, `SelectInput`, `TextAreaInput` and
 * `NumberInput` at `notch={false}`, built from the args of the stories above.
 */
export const InteractionTest: Story = {
	tags: ['test', '!autodocs'],
	parameters: {
		chromatic: { disableSnapshot: true },
		// the fields are fixed, so the controls would change nothing
		controls: { disable: true },
	},
	render: () => (
		<FlexStack gap="5">
			{LABELLED_CONTROLS.map(({ field }) => (
				<Field key={field.htmlFor} {...field} />
			))}
		</FlexStack>
	),
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);

		for (const { field, role } of LABELLED_CONTROLS) {
			const { label, description, htmlFor } = field;
			const [control] = canvas.getAllByRole(role, { name: label });

			await step(`"${label}" names its control`, async () => {
				await expect(control).toHaveAccessibleName(label);
				await expect(control.id).toBe(htmlFor);
			});

			await step(
				`"${label}" focuses its control when clicked`,
				async () => {
					await expect(control).not.toHaveFocus();
					await userEvent.click(canvas.getAllByText(label)[0]);
					await expect(control).toHaveFocus();
				},
			);

			await step(`"${label}" has its description read out`, async () => {
				await expect(control).toHaveAccessibleDescription(description);
			});
		}
	},
};

interface ValidatedEmailInputProps
	extends Pick<ComponentProps<typeof TextInput>, 'id' | 'placeholder'> {
	/** The id of the field's description, for `aria-describedby`. */
	describedBy: string;
	/** Shown in the input's reserved hint line while the value is invalid. */
	errorText: string;
}

/**
 * A `TextInput` that validates when the user leaves it and clears the error as
 * soon as the value is fixed, the timing Modern Web Guidance recommends. While
 * the error shows, the control points at it as well as at the description, so a
 * screen reader reads the message and not only "invalid".
 */
const ValidatedEmailInput = ({
	id,
	placeholder,
	describedBy,
	errorText,
}: ValidatedEmailInputProps) => {
	const [value, setValue] = useState('');
	const [isValid, setIsValid] = useState(true);
	const [isTouched, setIsTouched] = useState(false);
	const showError = isTouched && !isValid;
	const errorId = `${id}-error`;

	return (
		<TextInput
			id={id}
			name="email"
			type="email"
			placeholder={placeholder}
			notch={false}
			required
			aria-describedby={
				showError ? `${describedBy} ${errorId}` : describedBy
			}
			aria-invalid={showError}
			isTouched={isTouched}
			isValid={isValid}
			hintText={
				showError ? <span id={errorId}>{errorText}</span> : undefined
			}
			reserveHintSpace
			onBlur={(event) => {
				setIsTouched(true);
				setIsValid(event.currentTarget.validity.valid);
			}}
			value={value}
			onChange={(event) => {
				setValue(event.currentTarget.value);
				if (event.currentTarget.validity.valid) setIsValid(true);
			}}
		/>
	);
};

type ZeroLayoutShiftArgs = FieldProps &
	Pick<ValidatedEmailInputProps, 'errorText' | 'placeholder'> & {
		/** Labels the button that empties and restores the field's copy. */
		toggleCopyLabel: string;
	};

/**
 * A field whose label, indicator and description can be emptied and restored,
 * standing in for copy that arrives after the first render.
 */
const ZeroLayoutShiftField = ({
	errorText,
	placeholder,
	toggleCopyLabel,
	label,
	description,
	requiredIndicator,
	...field
}: ZeroLayoutShiftArgs) => {
	const [hasCopy, setHasCopy] = useState(true);

	return (
		<FlexStack gap="5">
			<Field
				{...field}
				label={hasCopy ? label : ''}
				description={hasCopy ? description : ''}
				requiredIndicator={hasCopy ? requiredIndicator : undefined}
			>
				<ValidatedEmailInput
					id={field.htmlFor}
					placeholder={placeholder}
					describedBy={descriptionId(field.htmlFor)}
					errorText={errorText}
				/>
			</Field>
			<div>
				<Button
					withDoubleClicks
					onClick={() => setHasCopy((current) => !current)}
				>
					{toggleCopyLabel}
				</Button>
			</div>
		</FlexStack>
	);
};

/**
 * The field occupies the same box in every state. `Field` reserves the label
 * and description lines, so they hold their height while their copy is empty;
 * the error appears in the one line the input already holds open with
 * `reserveHintSpace`. The play function records the field's box, empties and
 * restores the copy, drives the control through focus, typing, an error and its
 * correction, and asserts the box never changes.
 *
 * One line is reserved for each. Copy that wraps onto a second line takes the
 * room it needs.
 */
export const ZeroLayoutShift: StoryObj<ZeroLayoutShiftArgs> = {
	tags: ['test', '!autodocs'],
	// a geometry test: one viewport, where every line of copy fits its line
	parameters: { chromatic: { viewports: [1024] } },
	args: {
		label: EMAIL_LABEL,
		htmlFor: 'field-zero-shift',
		requiredIndicator: DECORATIVE_REQUIRED_MARKER,
		description: EMAIL_DESCRIPTION,
		placeholder: EMAIL_PLACEHOLDER,
		errorText: 'Enter a full email address.',
		toggleCopyLabel: 'Toggle copy',
	},
	argTypes: {
		children: { table: { disable: true } },
	},
	render: (args) => <ZeroLayoutShiftField {...args} />,
	play: async ({ args, canvasElement, step }) => {
		await canvasElement.ownerDocument.fonts.ready;

		const canvas = within(canvasElement);
		const field = canvasElement.querySelector(FIELD_SELECTOR)!;
		const [input] = canvas.getAllByRole('textbox');
		const [toggleCopy] = canvas.getAllByRole('button', {
			name: args.toggleCopyLabel,
		});
		const label = String(args.label);
		const initial = boxOf(field);

		await step('emptying the copy keeps both lines reserved', async () => {
			await userEvent.click(toggleCopy);
			await waitFor(() =>
				expect(canvas.queryAllByText(label)).toHaveLength(0),
			);
			await expect(input).toHaveAccessibleDescription('');
			await expect(boxOf(field)).toEqual(initial);
		});

		await step('copy that arrives late moves nothing', async () => {
			await userEvent.click(toggleCopy);
			await waitFor(() =>
				expect(canvas.getAllByText(label)[0]).toBeVisible(),
			);
			await expect(boxOf(field)).toEqual(initial);
		});

		await step('focusing the control moves nothing', async () => {
			await userEvent.click(canvas.getAllByText(label)[0]);
			await expect(input).toHaveFocus();
			await expect(boxOf(field)).toEqual(initial);
		});

		await step('typing moves nothing', async () => {
			await userEvent.type(input, 'driver@');
			await expect(input).toHaveValue('driver@');
			await expect(boxOf(field)).toEqual(initial);
		});

		await step('the error appears in the reserved line', async () => {
			await userEvent.tab();
			await waitFor(() =>
				expect(canvas.getAllByText(args.errorText)[0]).toBeVisible(),
			);
			await expect(input).toHaveAttribute('aria-invalid', 'true');
			await expect(input).toHaveAccessibleDescription(
				expect.stringContaining(args.errorText),
			);
			await expect(boxOf(field)).toEqual(initial);
		});

		await step(
			'correcting the value clears the error in place',
			async () => {
				await userEvent.type(input, 'fleet.example');
				await waitFor(() =>
					expect(canvas.queryAllByText(args.errorText)).toHaveLength(
						0,
					),
				);
				await expect(input).toHaveAttribute('aria-invalid', 'false');
				await expect(boxOf(field)).toEqual(initial);
			},
		);
	},
};
