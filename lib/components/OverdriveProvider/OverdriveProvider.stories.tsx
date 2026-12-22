import type { Meta, StoryObj } from '@storybook/react-vite';
import { colord } from 'colord';
import React, { useId } from 'react';
import { expect, within } from 'storybook/test';

import { focusOutlineStyle } from '../../styles/focusOutline.css';
import { themes } from '../../themes';
import flatRed from '../../themes/flat_red';
import { getContrastRatio } from '../../themes/helpers';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { CheckBox } from '../CheckBox';
import { FlexInline } from '../Flex/FlexInline';
import { Stack } from '../Stack';
import { Switch } from '../Switch';
import { Text } from '../Text';
import { TextLink } from '../TextLink';

import { OverdriveProvider } from './OverdriveProvider';

const meta: Meta<typeof OverdriveProvider> = {
	title: 'Utility/OverdriveProvider',
	component: OverdriveProvider,
	render: (args) => (
		<OverdriveProvider {...args}>
			<FlexInline gap="4">
				<Button variant="primary">Primary Button</Button>
				<Button variant="secondary">Secondary Button</Button>
			</FlexInline>
		</OverdriveProvider>
	),
};

export default meta;
type Story = StoryObj<typeof OverdriveProvider>;

/** Uses the default base theme */
export const Standard: Story = {};

/**
 * Example configured similar to overrides for Merchant Finder use the flat red theme and custom colour overrides.
 */
export const WithColorOverrides: Story = {
	args: {
		theme: flatRed,
		colorOverrides: {
			primaryBackground: '#6d39a8',
			primaryForeground: '#ffffff',
		},
	},
};

/**
 * Everything a brand colour reaches once `linkColor` is opted into as well.
 *
 * `primaryBackground` alone brands the solid and outlined buttons, the
 * selection controls and `<Text colour="primary">`. It deliberately leaves
 * links and focus rings alone — that colour was chosen as a fill behind white
 * text and is often illegible as link text — so branding those is a separate,
 * explicit `linkColor`. Compare the link here with `WithColorOverrides` above,
 * where it stays the theme's own colour.
 */
export const WithBrandedLinks: Story = {
	args: {
		theme: flatRed,
		colorOverrides: {
			primaryBackground: '#6d39a8',
			primaryForeground: '#ffffff',
			linkColor: '#6d39a8',
		},
	},
	render: (args) => (
		<OverdriveProvider {...args}>
			<Stack space="4">
				<FlexInline gap="4">
					<Button variant="primary">Primary Button</Button>
					<Button variant="primary" outlined>
						Outlined Button
					</Button>
					<Button variant="secondary">Secondary Button</Button>
				</FlexInline>
				<FlexInline gap="4">
					<Switch isSelected>Switch, on</Switch>
					<CheckBox checked value="branded">
						Checked
					</CheckBox>
				</FlexInline>
				<FlexInline gap="4">
					<TextLink href="#branded">A branded link</TextLink>
					<Text colour="primary">
						Text colour=&quot;primary&quot;
					</Text>
				</FlexInline>
			</Stack>
		</OverdriveProvider>
	),
};

const lightGrounds = ['white', 'gray300'] as const;
const darkGrounds = ['gray700', 'gray900'] as const;
const grounds = [...lightGrounds, ...darkGrounds];
const legacyLabel = 'baseTheme without accessibleFocusRing';

const isDarkGround = (ground: (typeof grounds)[number]) =>
	(darkGrounds as readonly string[]).includes(ground);

const RingsOnGrounds = ({
	accessibleFocusRing,
	label,
	theme,
}: {
	accessibleFocusRing: boolean;
	label: string;
	theme: (typeof themes)[number];
}) => {
	const labelId = useId();
	return (
		<OverdriveProvider
			theme={theme}
			accessibleFocusRing={accessibleFocusRing}
			noBodyLevelTheming
		>
			<Stack space="2">
				<Text strong id={labelId}>
					{label}
				</Text>
				<Box display="flex" role="group" aria-labelledby={labelId}>
					{grounds.map((ground) => {
						const dark = isDarkGround(ground);
						return (
							<Box
								key={ground}
								backgroundColor={ground}
								display="flex"
								gap="4"
								padding="6"
							>
								<Box
									as="button"
									type="button"
									className={focusOutlineStyle}
									color={dark ? 'reverse' : 'primary'}
									data-focus-visible
									padding="2"
								>
									{ground}
								</Box>
								<Box
									as="button"
									type="button"
									className={focusOutlineStyle}
									backgroundColor={dark ? 'page' : 'gray900'}
									color={dark ? 'primary' : 'reverse'}
									data-focus-visible
									padding="2"
								>
									{`${ground} filled`}
								</Box>
							</Box>
						);
					})}
				</Box>
			</Stack>
		</OverdriveProvider>
	);
};

const ringsIn = (
	canvasElement: HTMLElement,
	label: string,
	{ filled = false } = {},
) => {
	const [group] = within(canvasElement).getAllByRole('group', {
		name: label,
	});
	return grounds.map((ground) => {
		const [ring] = within(group).getAllByRole('button', {
			name: filled ? `${ground} filled` : ground,
		});
		return {
			ground,
			outline: getComputedStyle(ring).outlineColor,
			surface: getComputedStyle(ring.parentElement!).backgroundColor,
		};
	});
};

/**
 * The opt-in focus ring on light and dark grounds, in every theme.
 *
 * `accessibleFocusRing` gives the shared focus ring a colour that reaches 3:1
 * (WCAG 1.4.11) on each ground: `color.focus.ringOnLight` on white and the pale
 * grays, `color.focus.ringOnDark` on gray700 and darker. A `linkColor` brand
 * override still colours it. Without the prop the ring keeps the theme's link
 * colour on every ground, as the last row shows, so nothing changes until a
 * consumer opts in. Each ring is drawn permanently here so all of them can be
 * compared at once. The second button on each ground paints its own fill: its
 * ring is drawn outside it, on the ground, so it takes the ground's colour.
 */
export const AccessibleFocusRing: Story = {
	render: () => (
		<Stack space="6">
			{themes.map((theme) => (
				<RingsOnGrounds
					key={theme.name}
					theme={theme}
					label={theme.name}
					accessibleFocusRing
				/>
			))}
			<RingsOnGrounds
				theme={themes[0]}
				label={legacyLabel}
				accessibleFocusRing={false}
			/>
		</Stack>
	),
	play: async ({ canvasElement, step }) => {
		for (const theme of themes) {
			await step(
				`${theme.name} reaches 3:1 on every ground`,
				async () => {
					for (const filled of [false, true]) {
						for (const { ground, outline, surface } of ringsIn(
							canvasElement,
							theme.name,
							{ filled },
						)) {
							expect(
								1 / getContrastRatio(outline, surface),
								`${theme.name} ring ${outline} on ${ground} ${surface}`,
							).toBeGreaterThanOrEqual(3);
						}
					}
				},
			);
		}

		await step('keeps the legacy ring without the opt-in', async () => {
			const outlines = ringsIn(canvasElement, legacyLabel).map(
				({ outline }) => outline,
			);

			expect(new Set(outlines)).toEqual(
				new Set([
					colord(
						themes[0].tokens.colours.foreground.link,
					).toRgbString(),
				]),
			);
		});
	},
};
