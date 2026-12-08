/// <reference types="vite/client" />
import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { expect } from 'storybook/test';

import * as linearProgress from '../components/LinearProgressIndicator/LinearProgressIndicator.css';
import * as spinner from '../components/ProgressSpinner/ProgressSpinner.css';
import * as slideCountdown from '../components/SliderProgress/ProgressStep.css';

// Every component's styles, so the whole library's CSS is on the page.
import.meta.glob('../components/**/*.css.ts', { eager: true });

const meta = {
	title: 'Foundation/Motion',
	parameters: { chromatic: { disable: true } },
} satisfies Meta;

export default meta;

const NO_PREFERENCE = 'prefers-reduced-motion: no-preference';

/**
 * Movement that carries the information, so it stays under reduced motion:
 * indeterminate progress, and a slide's countdown bar.
 */
const ESSENTIAL = new Set([
	`.${linearProgress.linearProgressBar}`,
	`.${linearProgress.linearProgressBarInner}`,
	`.${spinner.circular}`,
	`.${spinner.path}`,
	`.${slideCountdown.fill}`,
	`.${slideCountdown.passed}`,
]);

/** Properties that move or resize a box when they change. */
const MOVED = String.raw`transform|translate|scale|rotate|width|height|inline-size|block-size|grid-template-(?:columns|rows)`;
const MOVING = new RegExp(String.raw`(^|[\s,])(${MOVED}|all)\b`);
const MOVING_KEYFRAME = new RegExp(String.raw`(^|[\s{;])(${MOVED})\s*:`);

/** The first class in a selector, which names the element styled. */
const firstClassOf = (selector: string) => /^\.[\w-]+/.exec(selector)?.[0];
const REDUCE = /prefers-reduced-motion(: reduce)?\)/;

interface Found {
	selector: string;
	media: string[];
	style: CSSStyleDeclaration;
}

/** Every style rule on the page, with the media conditions around it. */
const styleRules = () => {
	const found: Found[] = [];
	const moving = new Set<string>();
	const walk = (rules: CSSRuleList, media: string[]) => {
		for (const rule of Array.from(rules)) {
			if (rule instanceof CSSStyleRule) {
				found.push({
					selector: rule.selectorText,
					media,
					style: rule.style,
				});
				if (rule.cssRules.length > 0) walk(rule.cssRules, media);
			} else if (rule instanceof CSSKeyframesRule) {
				// Keyframes that move something, not only paint it.
				if (MOVING_KEYFRAME.test(rule.cssText)) moving.add(rule.name);
			} else if (rule instanceof CSSMediaRule) {
				walk(rule.cssRules, [...media, rule.conditionText]);
			} else if ('cssRules' in rule) {
				walk((rule as CSSGroupingRule).cssRules, media);
			}
		}
	};
	for (const sheet of Array.from(document.styleSheets)) {
		let rules: CSSRuleList;
		try {
			rules = sheet.cssRules;
		} catch {
			// A cross-origin sheet can't be read; none of ours is.
			continue;
		}
		walk(rules, []);
	}
	return { found, moving };
};

/** What a rule moves: a transform transition, or a keyframe animation. */
const movesIn =
	(moving: Set<string>) =>
	({ style }: Found) => {
		// A shorthand holding a `var()` isn't split into its longhands, so read
		// the shorthand as written too.
		const transitions = [
			style.getPropertyValue('transition-property'),
			style.getPropertyValue('transition'),
		].join(', ');
		const animation = [
			style.getPropertyValue('animation-name'),
			style.getPropertyValue('animation'),
		]
			.join(' ')
			.trim();
		return (
			MOVING.test(transitions) ||
			[...moving].some((name) =>
				new RegExp(`(^|[\\s,])${name}\\b`).test(animation),
			)
		);
	};

export const ReducedMotionTest: StoryObj = {
	name: 'Interaction Test: reduced motion',
	tags: ['test', '!autodocs', 'skip-themes'],
	render: () => <p>Checks every component style for unguarded movement.</p>,
	play: async () => {
		const { found: rules, moving } = styleRules();
		// A rule for the same selector under `prefers-reduced-motion: reduce`
		// that sets its transition or animation guards it too, as a component
		// that turns its motion off there does.
		const reduceOverrides = new Set(
			rules
				.filter(
					({ media, style }) =>
						media.some((m) => REDUCE.test(m)) &&
						/^(transition|animation)/.test(
							Array.from(style).join(' '),
						),
				)
				.map(({ selector }) => selector),
		);
		const unguarded = rules
			// Storybook's own chrome is not ours to check.
			.filter(({ selector }) => !selector.startsWith('.sb-'))
			.filter(
				({ selector }) => !ESSENTIAL.has(firstClassOf(selector) ?? ''),
			)
			.filter(movesIn(moving))
			.filter(
				(rule) =>
					!rule.media.some((m) => m.includes(NO_PREFERENCE)) &&
					!reduceOverrides.has(rule.selector),
			)
			.map(({ selector }) => selector);
		await expect(unguarded).toEqual([]);
	},
};
