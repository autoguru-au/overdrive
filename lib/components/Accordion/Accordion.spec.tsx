import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React, { useState } from 'react';
import type { Key } from 'react-aria';
import { describe, expect, it, vi } from 'vitest';

import {
	Accordion,
	AccordionFooter,
	AccordionHeader,
	AccordionItem,
	type AccordionProps,
	AccordionPanel,
} from '.';

const EXPANDED = 'aria-expanded';
const ONE = 'Getting started';
const TWO = 'Payments';
const THREE = 'Reporting';
const EXPAND_ALL = 'Expand all';

const header = (name: string) =>
	screen.getByRole('button', { name: new RegExp(`^${name}\\b`) });
const panelOf = (button: HTMLElement) =>
	document.querySelector<HTMLElement>(
		`[id="${button.getAttribute('aria-controls')}"]`,
	)!;

const renderAccordion = (props: Partial<AccordionProps> = {}) =>
	render(
		<Accordion {...props}>
			<AccordionItem id="one">
				<AccordionHeader trailing="2 guides">{ONE}</AccordionHeader>
				<AccordionPanel>
					<a href="#guide">Guide one</a>
				</AccordionPanel>
			</AccordionItem>
			<AccordionItem id="two">
				<AccordionHeader trailing="1 guide">{TWO}</AccordionHeader>
				<AccordionPanel>
					<a href="#invoice">Paying an invoice</a>
				</AccordionPanel>
				<AccordionFooter>Footer content</AccordionFooter>
			</AccordionItem>
			<AccordionItem id="three" isDisabled>
				<AccordionHeader>{THREE}</AccordionHeader>
				<AccordionPanel>Reporting content</AccordionPanel>
			</AccordionItem>
		</Accordion>,
	);

describe('<Accordion />', () => {
	it('gives every item ids of its own', () => {
		renderAccordion();
		const ids = [ONE, TWO, THREE].flatMap((name) => [
			header(name).id,
			header(name).getAttribute('aria-controls'),
		]);

		expect(new Set(ids).size).toBe(ids.length);
	});

	it('reports the full set of expanded ids', async () => {
		const user = userEvent.setup();
		const onExpandedChange = vi.fn();
		renderAccordion({ defaultExpandedKeys: ['one'], onExpandedChange });

		await user.click(header(TWO));

		expect(onExpandedChange).toHaveBeenLastCalledWith(
			new Set(['one', 'two']),
		);
	});

	it('follows expandedKeys when controlled', async () => {
		const user = userEvent.setup();
		const Controlled = () => {
			const [keys, setKeys] = useState<Set<Key>>(new Set(['two']));
			return (
				<>
					<button
						type="button"
						onClick={() => setKeys(new Set(['one']))}
					>
						Show the first
					</button>
					<Accordion expandedKeys={keys} onExpandedChange={setKeys}>
						<AccordionItem id="one">
							<AccordionHeader>{ONE}</AccordionHeader>
							<AccordionPanel>One</AccordionPanel>
						</AccordionItem>
						<AccordionItem id="two">
							<AccordionHeader>{TWO}</AccordionHeader>
							<AccordionPanel>Two</AccordionPanel>
						</AccordionItem>
					</Accordion>
				</>
			);
		};
		render(<Controlled />);
		expect(header(TWO)).toHaveAttribute(EXPANDED, 'true');

		await user.click(
			screen.getByRole('button', { name: 'Show the first' }),
		);

		expect(header(ONE)).toHaveAttribute(EXPANDED, 'true');
		expect(header(TWO)).toHaveAttribute(EXPANDED, 'false');
	});

	it('lets the accordion disable every item', async () => {
		const user = userEvent.setup();
		render(
			<Accordion isDisabled>
				<AccordionItem isDisabled={false}>
					<AccordionHeader>{ONE}</AccordionHeader>
					<AccordionPanel>One</AccordionPanel>
				</AccordionItem>
			</Accordion>,
		);

		await user.click(header(ONE));

		expect(header(ONE)).toHaveAttribute('aria-disabled', 'true');
		expect(header(ONE)).toHaveAttribute(EXPANDED, 'false');
	});

	it('keeps the footer visible when the item is collapsed', () => {
		renderAccordion();

		expect(screen.getByText('Footer content')).toBeVisible();
	});

	it('marks the state on the item, the header and the panel', async () => {
		const user = userEvent.setup();
		renderAccordion();
		const button = header(ONE);
		const heading = button.parentElement!;
		const item = heading.parentElement!;

		await user.click(button);

		for (const element of [item, heading, panelOf(button)]) {
			expect(element).toHaveAttribute('data-expanded');
		}
		expect(header(THREE).parentElement).toHaveAttribute('data-disabled');
	});

	it('takes the heading level and the panel role', () => {
		render(
			<Accordion headingAs="h2">
				<AccordionItem>
					<AccordionHeader>{ONE}</AccordionHeader>
					<AccordionPanel role="region">One</AccordionPanel>
				</AccordionItem>
				<AccordionItem>
					<AccordionHeader headingAs="h4">{TWO}</AccordionHeader>
					<AccordionPanel>Two</AccordionPanel>
				</AccordionItem>
			</Accordion>,
		);

		expect(header(ONE).parentElement!.tagName).toBe('H2');
		expect(header(TWO).parentElement!.tagName).toBe('H4');
		expect(panelOf(header(ONE))).toHaveAttribute('role', 'region');
	});

	it('shows no "Expand all" when one item at a time can be open', () => {
		renderAccordion({ showExpandAll: true, allowsMultipleExpanded: false });

		expect(
			screen.queryByRole('button', { name: EXPAND_ALL }),
		).not.toBeInTheDocument();
	});

	it('hides the Show and Hide labels from assistive technology', () => {
		renderAccordion({ indicatorStyle: 'showHide' });

		expect(header(TWO)).toHaveAccessibleName(/^Payments\s?,\s?1 guide$/);
		expect(
			within(header(TWO)).getByText('Show').closest('[aria-hidden]'),
		).not.toBeNull();
	});

	it('removes the caret when the indicator is null', () => {
		renderAccordion({ indicator: null });

		expect(header(ONE).querySelector('svg')).toBeNull();
	});

	it('disables "Expand all" when every item is disabled', async () => {
		const user = userEvent.setup();
		render(
			<Accordion showExpandAll>
				<AccordionItem id="one" isDisabled>
					<AccordionHeader>{ONE}</AccordionHeader>
					<AccordionPanel>One</AccordionPanel>
				</AccordionItem>
			</Accordion>,
		);
		const expandAll = screen.getByRole('button', { name: EXPAND_ALL });

		expect(expandAll).toHaveAttribute('aria-disabled', 'true');
		await user.click(expandAll);
		expect(header(ONE)).toHaveAttribute(EXPANDED, 'false');
	});
});

describe('<AccordionItem /> on its own', () => {
	it('holds its own state', async () => {
		const user = userEvent.setup();
		const onExpandedChange = vi.fn();
		render(
			<AccordionItem defaultExpanded onExpandedChange={onExpandedChange}>
				<AccordionHeader>{ONE}</AccordionHeader>
				<AccordionPanel>One</AccordionPanel>
			</AccordionItem>,
		);
		expect(header(ONE)).toHaveAttribute(EXPANDED, 'true');

		await user.click(header(ONE));

		expect(header(ONE)).toHaveAttribute(EXPANDED, 'false');
		expect(onExpandedChange).toHaveBeenCalledWith(false);
	});

	it('takes its Show and Hide labels from its header', async () => {
		const user = userEvent.setup();
		render(
			<AccordionItem>
				<AccordionHeader
					indicatorStyle="showHide"
					showLabel="Mostrar"
					hideLabel="Ocultar"
				>
					{ONE}
				</AccordionHeader>
				<AccordionPanel>One</AccordionPanel>
			</AccordionItem>,
		);

		expect(within(header(ONE)).getByText('Mostrar')).toBeInTheDocument();
		expect(within(header(ONE)).getByText('Ocultar')).toBeInTheDocument();
		expect(within(header(ONE)).queryByText('Show')).not.toBeInTheDocument();
		await user.click(header(ONE));
		expect(header(ONE)).toHaveAttribute(EXPANDED, 'true');
	});

	it('throws when a header is outside an item', () => {
		vi.spyOn(console, 'error').mockImplementation(() => {});

		expect(() => render(<AccordionHeader>{ONE}</AccordionHeader>)).toThrow(
			'AccordionHeader must be used inside an AccordionItem.',
		);
	});
});
