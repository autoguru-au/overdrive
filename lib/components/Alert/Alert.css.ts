import { globalStyle, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { focusOutlineStyle } from '../../styles/focusOutline.css';
import { cssLayerComponent } from '../../styles/layers.css';
import { overdriveTokens as vars } from '../../themes/theme.css';

export const contained = style({
	maxWidth: '640px',
	minWidth: '280px',
});

const TAB_WIDTH = '6px';
const BODY_MIN_SHARE = '60%';
const DETAIL_GAP = vars.space['3'];
const CLOSE_SIZE = vars.space['6'];
const COPY_LINE = vars.typography.size.p1;
const CONTENT_GAP = vars.space['1'];
const ACTION_BAND = `calc(${COPY_LINE.lineHeight} * 3 + ${CONTENT_GAP})`;

const tinted = (backgroundColor: string) => ({
	'@layer': {
		[cssLayerComponent]: { backgroundColor },
	},
});

export const styledAlert = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				borderRadius: vars.border.radius.xsmall,
				color: vars.color.foreground.primary,
				display: 'flex',
				overflow: 'hidden',
			},
		},
	},
	variants: {
		appearance: {
			detail: {
				'@layer': {
					[cssLayerComponent]: {
						backgroundColor: vars.color.background.default,
						border: `${vars.border.width['1']} solid ${vars.color.border.default}`,
						boxShadow: vars.elevation.z3,
					},
				},
			},
			message: {
				'@layer': {
					[cssLayerComponent]: {
						gap: vars.space['2'],
						padding: vars.space['3'],
					},
				},
			},
		},
		intent: {
			danger: {},
			information: {},
			success: {},
			warning: {},
		},
	},
	compoundVariants: [
		{
			variants: { appearance: 'message', intent: 'danger' },
			style: tinted(vars.color.alert.backgroundSubtle),
		},
		{
			variants: { appearance: 'message', intent: 'information' },
			style: tinted(vars.color.info.backgroundSubtle),
		},
		{
			variants: { appearance: 'message', intent: 'success' },
			style: tinted(vars.color.success.backgroundSubtle),
		},
		{
			variants: { appearance: 'message', intent: 'warning' },
			style: tinted(vars.color.warning.backgroundSubtle),
		},
	],
});

export const tab = recipe({
	base: {
		'@layer': {
			[cssLayerComponent]: {
				alignSelf: 'stretch',
				flex: `0 0 ${TAB_WIDTH}`,
			},
		},
	},
	variants: {
		intent: {
			danger: tinted(vars.color.alert.foreground),
			information: tinted(vars.color.info.foreground),
			success: tinted(vars.color.success.foreground),
			warning: tinted(vars.color.warning.foreground),
		},
	},
});

export const detailBody = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'flex',
			flex: '1',
			gap: DETAIL_GAP,
			minWidth: 0,
			padding: `${vars.space['4']} ${vars.space['5']}`,
		},
	},
});

export const detailMain = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			display: 'flex',
			flex: '1',
			flexWrap: 'wrap',
			gap: vars.space['3'],
			minWidth: 0,
		},
	},
});

export const content = style({
	'@layer': {
		[cssLayerComponent]: {
			display: 'flex',
			flex: `1 1 ${BODY_MIN_SHARE}`,
			flexDirection: 'column',
			gap: CONTENT_GAP,
			minWidth: 0,
		},
	},
});

export const iconSlot = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			display: 'flex',
			flex: 'none',
			height: vars.typography.size.p1.lineHeight,
		},
	},
});

export const messageIconSlot = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			display: 'flex',
			flex: 'none',
			height: vars.typography.size.p2.lineHeight,
		},
	},
});

/**
 * The action is centred on the copy beside it while that copy is short. The
 * slot is as tall as the row, up to a title and two lines of copy, and centres
 * the action inside itself, so beside longer copy the action stays near the
 * top, with the close control and the start of the text, and does not drift
 * down to the middle of a paragraph. An action taller than that keeps its own
 * height.
 */
export const actionSlot = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'center',
			alignSelf: 'stretch',
			display: 'flex',
			flex: 'none',
			maxBlockSize: ACTION_BAND,
			maxWidth: '100%',
			minBlockSize: 'min-content',
		},
	},
});

export const heading = style({
	'@layer': {
		[cssLayerComponent]: {
			fontSize: vars.typography.size.p1.fontSize,
			fontWeight: vars.typography.fontWeight.semiBold,
			lineHeight: vars.typography.size.p1.lineHeight,
			margin: 0,
		},
	},
});

export const messageText = style({
	'@layer': {
		[cssLayerComponent]: {
			flex: '1',
			fontSize: vars.typography.size.p2.fontSize,
			lineHeight: vars.typography.size.p2.lineHeight,
			minWidth: 0,
		},
	},
});

export const closeButton = style([
	focusOutlineStyle,
	{
		'@layer': {
			[cssLayerComponent]: {
				alignItems: 'center',
				alignSelf: 'start',
				background: 'none',
				border: 'none',
				borderRadius: vars.border.radius.xsmall,
				color: vars.color.foreground.tertiary,
				cursor: 'pointer',
				display: 'flex',
				flex: 'none',
				justifyContent: 'center',
				minHeight: CLOSE_SIZE,
				minWidth: CLOSE_SIZE,
				padding: 0,
				selectors: {
					'&:hover': {
						color: vars.color.foreground.primary,
					},
				},
			},
		},
	},
]);

/**
 * The action slot of an alert that has a close control as well. The close
 * control stands in a column of its own at the end of the alert, which leaves
 * the copy and the action that much less room. An action that has wrapped
 * below the copy sits on a line of its own, lower than the close control, so
 * there it may run on under that column as far as the alert's padding. A
 * label that fits the alert then stays on one line where the narrower column
 * would have broken it in two. Beside the copy the action is never that
 * wide, so nothing changes there.
 */
export const actionSlotBesideClose = style({
	'@layer': {
		[cssLayerComponent]: {
			maxWidth: `calc(100% + ${DETAIL_GAP} + ${CLOSE_SIZE})`,
		},
	},
});

/**
 * The body of a detail alert that has an action and no title. Its one line of
 * copy is shorter than the action beside it, so the row is as tall as the
 * action and the copy is centred in it. The icon and the close control would
 * otherwise stay at the top of the row, above the line they belong to. Here
 * they are set on the baseline of the copy's first line instead, wherever the
 * row puts it, so the icon, the copy, the action and the close control share
 * one centre line. Copy that wraps keeps them on its first line, as in every
 * other detail alert.
 *
 * The icon and the cross are images and have no baseline of their own, so
 * each slot gets one from an empty character set in the type of the copy.
 */
export const detailBodyOnCopyBaseline = style({
	'@layer': {
		[cssLayerComponent]: {
			alignItems: 'baseline',
		},
	},
});

globalStyle(
	`${detailBodyOnCopyBaseline} > ${iconSlot}::before, ${detailBodyOnCopyBaseline} > ${closeButton}::before`,
	{
		'@layer': {
			[cssLayerComponent]: {
				content: String.raw`"\200b"`,
				fontSize: COPY_LINE.fontSize,
				lineHeight: COPY_LINE.lineHeight,
			},
		},
	},
);

globalStyle(`${detailBodyOnCopyBaseline} > ${closeButton}`, {
	'@layer': {
		[cssLayerComponent]: {
			alignSelf: 'baseline',
		},
	},
});

export type StyledAlertProps = NonNullable<RecipeVariants<typeof styledAlert>>;
