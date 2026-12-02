import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { type ComponentProps } from 'react';
import { action } from 'storybook/actions';
import { expect, fn, userEvent, within } from 'storybook/test';

import { Button } from '../Button/Button';
import { Text } from '../Text/Text';

import { Alert } from './Alert';

const onRequestClose = fn(action('onRequestClose'));
const onAction = fn(action('action'));
type Intent = ComponentProps<typeof Alert>['intent'];

const intents = ['information', 'success', 'warning', 'danger'] as Intent[];

const INVOICE_SENT = 'Your invoice was sent to abc@supplier.co';
const INVOICE_SENT_TITLE = 'Invoice sent';
const LONG_BODY =
	'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a,';

const INVOICE_FAILED_TITLE = 'Invoice not sent';
const INVOICE_FAILED =
	'We could not reach abc@supplier.co. Check the address and try again.';
const RESEND_LABEL = 'Resend invoice';
const DISMISS_LABEL = 'Dismiss';

const meta = {
	title: 'Components/Alert',
	component: Alert,
	args: {
		intent: 'success',
	},
	argTypes: {
		children: { control: false },
		intent: {
			options: intents,
			control: {
				type: 'select',
			},
		},
		appearance: {
			options: [undefined, 'detail', 'message'],
			control: {
				type: 'select',
			},
		},
	},
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

const Grid = ({ children }: { children: React.ReactNode }) => (
	<div
		style={{
			display: 'grid',
			gridAutoFlow: 'row dense',
			gridGap: '24px',
		}}
	>
		{children}
	</div>
);

export const Standard: Story = {
	args: {
		onRequestClose,
		children: (
			<Text>
				Your invoice was sent to <Text strong>abc@supplier.co</Text>
			</Text>
		),
	},
	render: (args) => (
		<Grid>
			<div>
				<Alert {...args} />
			</div>
		</Grid>
	),
};

export const StandardAllIntents: Story = {
	args: {
		onRequestClose,
	},
	render: (args) => (
		<Grid>
			<div>
				<Alert {...args} intent="success">
					<Text>
						Your invoice was sent to{' '}
						<Text strong>abc@supplier.co</Text>
					</Text>
				</Alert>
			</div>
			<div>
				<Alert {...args} intent="warning">
					This will affect job changes
				</Alert>
			</div>
			<div>
				<Alert {...args} intent="danger">
					Something went wrong
				</Alert>
			</div>
			<div>
				<Alert {...args} intent="information">
					Something worth noting happened
				</Alert>
			</div>
			<div>
				<Alert {...args} intent="information">
					{LONG_BODY}
				</Alert>
			</div>
		</Grid>
	),
};

export const InlineAllIntents: Story = {
	args: {
		inline: true,
		onRequestClose,
	},
	render: StandardAllIntents.render,
};

export const NoneDismissibleAllIntents: Story = {
	args: {
		dismissible: false,
		onRequestClose,
	},
	render: StandardAllIntents.render,
};

export const DetailAllIntents: Story = {
	args: {
		appearance: 'detail',
	},
	render: (args) => (
		<Grid>
			{intents.map((intent) => (
				<Alert {...args} key={intent} intent={intent}>
					{INVOICE_SENT}
				</Alert>
			))}
		</Grid>
	),
};

export const DetailWithTitleAndAction: Story = {
	args: {
		appearance: 'detail',
		title: INVOICE_SENT_TITLE,
		action: (
			<Button
				variant="primary"
				outlined
				size="small"
				onClick={action('action')}
			>
				View invoice
			</Button>
		),
	},
	render: (args) => (
		<Grid>
			{intents.map((intent) => (
				<Alert {...args} key={intent} intent={intent}>
					{INVOICE_SENT}
				</Alert>
			))}
		</Grid>
	),
};

export const DetailWithTitleAndClose: Story = {
	args: {
		appearance: 'detail',
		intent: 'information',
		title: 'Info message heading',
		onRequestClose,
		children: LONG_BODY,
	},
	render: (args) => (
		<Grid>
			<Alert {...args} />
		</Grid>
	),
};

export const DetailLongBody: Story = {
	args: {
		appearance: 'detail',
		intent: 'information',
		onRequestClose,
		children: LONG_BODY,
	},
	render: (args) => (
		<Grid>
			<Alert {...args} />
		</Grid>
	),
};

const actionButton = (label: string) => (
	<Button variant="primary" outlined size="small" onClick={onAction}>
		{label}
	</Button>
);

const invoiceFailedArgs = {
	appearance: 'detail',
	title: INVOICE_FAILED_TITLE,
	action: actionButton(RESEND_LABEL),
	closeLabel: DISMISS_LABEL,
	onRequestClose,
	children: INVOICE_FAILED,
} satisfies Story['args'];

/** Column widths either side of the point where the action wraps. */
const COLUMN_WIDTHS = [440, 472];
// wide enough for the action to sit beside the copy, narrow enough to wrap it
const NO_TITLE_WRAP_WIDTH = 560;
const NO_TITLE_TWO_LINES =
	'Invoice archived. You can find it under Archived for the next 90 days.';

const ACTION_AND_CLOSE_EXAMPLES = [
	{
		intent: 'information',
		title: 'Invoice scheduled',
		body: 'It goes to abc@supplier.co at 9\u00A0am tomorrow.',
		actionLabel: 'Send now',
	},
	{
		intent: 'success',
		title: INVOICE_SENT_TITLE,
		body: 'abc@supplier.co has received it.',
		actionLabel: 'View invoice',
	},
	{
		intent: 'warning',
		title: 'Invoice overdue',
		body: 'abc@supplier.co has not paid it within 30 days.',
		actionLabel: 'Send reminder',
	},
	{
		intent: 'danger',
		title: INVOICE_FAILED_TITLE,
		body: INVOICE_FAILED,
		actionLabel: RESEND_LABEL,
	},
] as const;

/**
 * Under `appearance="detail"` an alert can offer an action and be dismissed
 * as well. The action sits beside the copy, or below it where there is no
 * room beside, and the close control keeps its place at the top of the end
 * edge. The action comes first in the tab order.
 */
export const DetailWithActionAndClose: Story = {
	args: {
		appearance: 'detail',
		closeLabel: DISMISS_LABEL,
		onRequestClose,
	},
	render: (args) => (
		<Grid>
			{ACTION_AND_CLOSE_EXAMPLES.map(
				({ actionLabel, body, intent, title }) => (
					<Alert
						{...args}
						action={actionButton(actionLabel)}
						intent={intent}
						key={intent}
						title={title}
					>
						{body}
					</Alert>
				),
			)}
		</Grid>
	),
};

/**
 * The least an alert with both controls can hold: one line of copy and no
 * title. Where the action fits beside the copy, the icon, the copy, the
 * action and the close control share one centre line. When the copy wraps,
 * as in the second alert, the icon and the close control stay on its first
 * line.
 */
export const DetailWithActionAndCloseNoTitle: Story = {
	args: {
		appearance: 'detail',
		intent: 'success',
		action: actionButton('Undo'),
		closeLabel: DISMISS_LABEL,
		onRequestClose,
		children: 'Invoice archived',
	},
	render: (args) => (
		<Grid>
			<Alert {...args} />
			<div style={{ maxWidth: NO_TITLE_WRAP_WIDTH }}>
				<Alert {...args}>{NO_TITLE_TWO_LINES}</Alert>
			</div>
		</Grid>
	),
};

/**
 * A long body beside both controls. The action stays within the first lines
 * of the copy, near the close control, and does not drift to the middle of
 * the paragraph.
 */
export const DetailWithActionAndCloseLongBody: Story = {
	args: {
		...invoiceFailedArgs,
		intent: 'danger',
		children: LONG_BODY,
	},
	render: (args) => (
		<Grid>
			<Alert {...args} />
		</Grid>
	),
};

/**
 * Either side of the width at which the action moves beside the copy: a
 * 440px column holds it below the copy, a 472px column beside it. Either way
 * the action's label shows in full and the close control keeps its corner.
 * At 320px both columns are narrower than their limit and look the same.
 */
export const DetailWithActionAndCloseInAColumn: Story = {
	args: {
		...invoiceFailedArgs,
		intent: 'danger',
	},
	render: (args) => (
		<Grid>
			{COLUMN_WIDTHS.map((width) => (
				<div key={width} style={{ maxWidth: width }}>
					<Alert {...args} />
				</div>
			))}
		</Grid>
	),
};

/**
 * German copy with a long action label. Below the copy the action may run
 * under the close control's column, so the label stays on one line and shows
 * in full at 320px.
 */
export const DetailWithActionAndCloseLongCopyGerman: Story = {
	args: {
		appearance: 'detail',
		intent: 'danger',
		title: 'Rechnung konnte nicht versendet werden',
		action: actionButton('Rechnung erneut senden'),
		closeLabel: 'Schließen',
		onRequestClose,
		children:
			'Wir konnten die Rechnung nicht an abc@supplier.co zustellen. Bitte überprüfen Sie die E‑Mail-Adresse in den Kontoeinstellungen und versuchen Sie es anschließend erneut.',
	},
	render: (args) => (
		<Grid>
			<Alert {...args} />
		</Grid>
	),
};

/**
 * Japanese copy, which breaks between any two characters. The copy wraps
 * inside its column and the action's label stays whole.
 */
export const DetailWithActionAndCloseLongCopyJapanese: Story = {
	args: {
		appearance: 'detail',
		intent: 'danger',
		title: '請求書を送信できませんでした',
		action: actionButton('請求書を再送信'),
		closeLabel: '閉じる',
		onRequestClose,
		children:
			'abc@supplier.co に請求書を送信できませんでした。アカウント設定でメールアドレスを確認してから、もう一度お試しください。',
	},
	render: (args) => (
		<Grid>
			<Alert {...args} />
		</Grid>
	),
};

export const MessageAllIntents: Story = {
	args: {
		appearance: 'message',
	},
	render: (args) => (
		<Grid>
			{intents.map((intent) => (
				<Alert {...args} key={intent} intent={intent}>
					You have 1 new notification
				</Alert>
			))}
		</Grid>
	),
};

export const InteractionTest: Story = {
	args: {
		appearance: 'detail',
		title: INVOICE_SENT_TITLE,
		onRequestClose,
		children: INVOICE_SENT,
	},
	render: (args) => (
		<Grid>
			<Alert {...args} />
			<Alert {...args} appearance="message" title={undefined}>
				You have 1 new notification
			</Alert>
		</Grid>
	),
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);

		await step('the detail layout is announced as an alert', async () => {
			const [alert] = canvas.getAllByRole('alert');

			await expect(alert).toBeInTheDocument();
			await expect(alert).toHaveTextContent(INVOICE_SENT_TITLE);
		});

		await step('the message layout is a passive status', async () => {
			const [status] = canvas.getAllByRole('status');

			await expect(status).toHaveTextContent(
				'You have 1 new notification',
			);
		});

		await step('the message layout offers no close control', async () => {
			const [status] = canvas.getAllByRole('status');

			await expect(
				within(status).queryByRole('button', { name: 'close' }),
			).toBeNull();
		});

		await step('the close control is reachable and clickable', async () => {
			const [close] = canvas.getAllByRole('button', { name: 'close' });

			await close.focus();
			await expect(close).toHaveFocus();

			await userEvent.click(close);

			await expect(args.onRequestClose).toHaveBeenCalledOnce();
		});
	},
};

const boxOf = (element: Element) => {
	const { height, width, x, y } = element.getBoundingClientRect();

	return { height, width, x, y };
};

const offsetWithin = (element: Element, root: Element) => {
	const inner = element.getBoundingClientRect();
	const outer = root.getBoundingClientRect();

	return { x: inner.x - outer.x, y: inner.y - outer.y };
};

/**
 * A regression guard. The close control follows the action in the tab order,
 * the two never overlap, the close control does not move the copy, and
 * neither focus nor a press changes any box. At 320px the close control sits
 * above the action while the action is still first in the tab order: the
 * action is the answer the alert asks for, and dismissing comes after it.
 */
export const DetailWithActionAndCloseInteractionTest: Story = {
	args: {
		...invoiceFailedArgs,
		intent: 'danger',
	},
	render: (args) => (
		<Grid>
			<Alert {...args} />
			<Alert {...args} dismissible={false} />
		</Grid>
	),
	play: async ({ args, canvasElement, step }) => {
		const canvas = within(canvasElement);
		const [withClose, actionOnly] = canvas.getAllByRole('alert');
		const [resend] = within(withClose).getAllByRole('button', {
			name: RESEND_LABEL,
		});
		const [dismiss] = within(withClose).getAllByRole('button', {
			name: DISMISS_LABEL,
		});
		const [copy] = within(withClose).getAllByText(INVOICE_FAILED);

		// Measure after the web font swaps in, or the first box is stale.
		await canvasElement.ownerDocument.fonts.ready;

		const boxes = () => ({
			close: offsetWithin(dismiss, withClose),
			copy: {
				...offsetWithin(copy, withClose),
				width: boxOf(copy).width,
			},
			resend: offsetWithin(resend, withClose),
			root: {
				height: boxOf(withClose).height,
				width: boxOf(withClose).width,
			},
		});
		const before = boxes();

		await step('both controls are exposed', async () => {
			await expect(resend).toBeVisible();
			await expect(dismiss).toBeVisible();
			await expect(
				within(actionOnly).queryByRole('button', {
					name: DISMISS_LABEL,
				}),
			).toBeNull();
		});

		await step('the close control follows the action', async () => {
			resend.focus();
			await expect(resend).toHaveFocus();

			await userEvent.tab();
			await expect(dismiss).toHaveFocus();
		});

		await step('the controls do not overlap', async () => {
			const action = resend.getBoundingClientRect();
			const close = dismiss.getBoundingClientRect();

			await expect(
				action.right <= close.left || action.top >= close.bottom,
			).toBe(true);
		});

		await step('the close control does not move the copy', async () => {
			const [actionOnlyCopy] =
				within(actionOnly).getAllByText(INVOICE_FAILED);

			await expect(offsetWithin(copy, withClose)).toEqual(
				offsetWithin(actionOnlyCopy, actionOnly),
			);
		});

		await step('focus changes no box', async () => {
			resend.focus();
			await expect(boxes()).toEqual(before);

			dismiss.focus();
			await expect(boxes()).toEqual(before);
		});

		await step('each control calls only its own handler', async () => {
			await userEvent.click(resend);
			await expect(onAction).toHaveBeenCalledOnce();
			await expect(args.onRequestClose).not.toHaveBeenCalled();

			dismiss.focus();
			await userEvent.keyboard('{Enter}');
			await expect(args.onRequestClose).toHaveBeenCalledOnce();
			await expect(onAction).toHaveBeenCalledOnce();
		});

		await step('pressing the controls changes no box', async () => {
			await expect(boxes()).toEqual(before);
		});
	},
};
