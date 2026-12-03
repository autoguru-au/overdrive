import { HouseLineIcon } from '@autoguru/icons';
import { act, fireEvent, render, screen } from '@testing-library/react';
import React, { cloneElement, useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { SideNav, SideNavItem, SideNavSection } from '.';

const renderSection = (
	props: Partial<React.ComponentProps<typeof SideNavSection>> = {},
) =>
	render(
		<SideNav>
			<SideNavSection label={SETTINGS} {...props}>
				<SideNavItem label={PROFILE} href={PROFILE_HREF} />
			</SideNavSection>
		</SideNav>,
	);

const EXPANDED = 'aria-expanded';
const HOME = 'Home';
/** An icon element that names itself, as a consumer's own icon might. */
const LABELLED_ICON = cloneElement(HouseLineIcon, {
	'aria-label': 'House',
}) as typeof HouseLineIcon;
const TOOLTIP = 'tooltip';
const SETTINGS = 'Settings';
const PROFILE = 'Profile';
const PROFILE_HREF = '/profile';

const header = () => screen.getByRole('button', { name: SETTINGS });
/** The list a section discloses, inside the clip that opens and closes it. */
const panel = () =>
	header().nextElementSibling!.firstElementChild as HTMLElement;

/** Runs every pending timer, as if the pointer's grace period had passed. */
const elapse = () =>
	act(() => {
		vi.runAllTimers();
	});

describe('<SideNav />', () => {
	it('should not throw', () => {
		expect(() =>
			render(
				<SideNav>
					<SideNavItem label={HOME} href="/" />
				</SideNav>,
			),
		).not.toThrow();
	});

	it('should match snapshot', () => {
		const { container } = render(
			<SideNav aria-label="Primary" testId="rail">
				<SideNavItem
					label={HOME}
					icon={HouseLineIcon}
					href="/"
					selected
				/>
				<SideNavItem label="Sign out" onClick={() => {}} />
				<SideNavSection label={SETTINGS} icon={HouseLineIcon}>
					<SideNavItem label={PROFILE} href={PROFILE_HREF} disabled />
				</SideNavSection>
			</SideNav>,
		);
		expect(container.firstChild).toMatchSnapshot();
	});

	it('should name the navigation landmark, defaulting to Main', () => {
		const { rerender } = render(
			<SideNav>
				<SideNavItem label={HOME} href="/" />
			</SideNav>,
		);
		expect(
			screen.getByRole('navigation', { name: 'Main' }),
		).toBeInTheDocument();

		rerender(
			<SideNav aria-label="Hauptnavigation">
				<SideNavItem label={HOME} href="/" />
			</SideNav>,
		);
		expect(
			screen.getByRole('navigation', { name: 'Hauptnavigation' }),
		).toBeInTheDocument();
	});

	describe('SideNavSection', () => {
		it('should start open and toggle itself when uncontrolled', () => {
			const onOpenChange = vi.fn();
			renderSection({ onOpenChange });

			expect(header()).toHaveAttribute(EXPANDED, 'true');
			expect(panel().parentElement).not.toHaveAttribute('inert');

			fireEvent.click(header());
			expect(header()).toHaveAttribute(EXPANDED, 'false');
			expect(panel().parentElement).toHaveAttribute('inert');
			expect(onOpenChange).toHaveBeenLastCalledWith(false);

			fireEvent.click(header());
			expect(header()).toHaveAttribute(EXPANDED, 'true');
			expect(panel().parentElement).not.toHaveAttribute('inert');
			expect(onOpenChange).toHaveBeenLastCalledWith(true);
		});

		it('should follow the open prop and not toggle itself when controlled', () => {
			const onOpenChange = vi.fn();
			renderSection({ open: false, onOpenChange });

			expect(header()).toHaveAttribute(EXPANDED, 'false');
			expect(panel().parentElement).toHaveAttribute('inert');

			fireEvent.click(header());
			expect(onOpenChange).toHaveBeenCalledTimes(1);
			expect(onOpenChange).toHaveBeenLastCalledWith(true);
			// The owner did not change the prop, so nothing moves.
			expect(header()).toHaveAttribute(EXPANDED, 'false');
			expect(panel().parentElement).toHaveAttribute('inert');
		});

		it('should open and close when the owner updates the open prop', () => {
			const Controlled = () => {
				const [open, setOpen] = useState(false);
				return (
					<SideNav>
						<SideNavSection
							label={SETTINGS}
							open={open}
							onOpenChange={setOpen}
						>
							<SideNavItem label={PROFILE} href={PROFILE_HREF} />
						</SideNavSection>
					</SideNav>
				);
			};
			render(<Controlled />);

			fireEvent.click(header());
			expect(header()).toHaveAttribute(EXPANDED, 'true');
			expect(panel().parentElement).not.toHaveAttribute('inert');

			fireEvent.click(header());
			expect(header()).toHaveAttribute(EXPANDED, 'false');
			expect(panel().parentElement).toHaveAttribute('inert');
		});

		it('should link the header button to the list it discloses', () => {
			renderSection();
			expect(panel().tagName).toBe('UL');
			expect(panel().id).not.toBe('');
			expect(header()).toHaveAttribute('aria-controls', panel().id);
			expect(panel()).toHaveAttribute('aria-labelledby', header().id);
		});

		it('should render a plain heading with its items always shown when not collapsible', () => {
			renderSection({ collapsible: false, open: false });

			expect(screen.queryByRole('button', { name: SETTINGS })).toBeNull();
			const list = screen.getByRole('list', { name: SETTINGS });
			expect(list.parentElement).not.toHaveAttribute('inert');
			expect(
				screen.getByRole('link', { name: PROFILE }),
			).toBeInTheDocument();
		});
	});

	describe('SideNavItem', () => {
		it('should render a link with an href and a button without one', () => {
			const onClick = vi.fn();
			render(
				<SideNav>
					<SideNavItem label={HOME} href="/home" />
					<SideNavItem label="Sign out" onClick={onClick} />
				</SideNav>,
			);

			expect(screen.getByRole('link', { name: HOME })).toHaveAttribute(
				'href',
				'/home',
			);
			const button = screen.getByRole('button', { name: 'Sign out' });
			expect(button).toHaveAttribute('type', 'button');
			fireEvent.click(button);
			expect(onClick).toHaveBeenCalledTimes(1);
		});

		it('should mark only the selected item as the current page', () => {
			render(
				<SideNav>
					<SideNavItem label={HOME} href="/" selected />
					<SideNavItem label="Bookings" href="/bookings" />
				</SideNav>,
			);

			expect(screen.getByRole('link', { name: HOME })).toHaveAttribute(
				'aria-current',
				'page',
			);
			expect(
				screen.getByRole('link', { name: 'Bookings' }),
			).not.toHaveAttribute('aria-current');
		});

		it('should make disabled items inert: no href, out of the Tab order, clicks ignored', () => {
			const onClick = vi.fn();
			render(
				<SideNav>
					<SideNavItem
						label={HOME}
						href="/"
						onClick={onClick}
						disabled
					/>
					<SideNavItem label="Sign out" onClick={onClick} disabled />
				</SideNav>,
			);

			const link = screen.getByRole('link', { name: HOME });
			expect(link).toHaveAttribute('aria-disabled', 'true');
			expect(link).not.toHaveAttribute('href');
			const button = screen.getByRole('button', { name: 'Sign out' });
			expect(button).toHaveAttribute('aria-disabled', 'true');
			expect(button).toHaveAttribute('tabindex', '-1');

			fireEvent.click(link);
			fireEvent.click(button);
			expect(onClick).not.toHaveBeenCalled();
		});
	});

	it.each(['textIcon', 'iconOnly'] as const)(
		'should name a row by its label alone in the %s rail, whatever the icon carries',
		(type) => {
			render(
				<SideNav type={type}>
					<SideNavItem label={HOME} icon={LABELLED_ICON} href="/" />
				</SideNav>,
			);

			expect(screen.getByRole('link')).toHaveAccessibleName(HOME);
		},
	);

	describe('icon-only rail', () => {
		it('should keep each label as the accessible name', () => {
			render(
				<SideNav type="iconOnly">
					<SideNavItem label={HOME} icon={HouseLineIcon} href="/" />
					<SideNavSection label={SETTINGS} icon={HouseLineIcon}>
						<SideNavItem
							label={PROFILE}
							icon={HouseLineIcon}
							href={PROFILE_HREF}
						/>
					</SideNavSection>
				</SideNav>,
			);

			expect(
				screen.getByRole('link', { name: HOME }),
			).toBeInTheDocument();
			expect(
				screen.getByRole('button', { name: SETTINGS }),
			).toBeInTheDocument();
			expect(
				screen.getByRole('link', { name: PROFILE }),
			).toBeInTheDocument();
		});

		it('should stand the first two characters of the label in for a missing icon, hidden from assistive technology', () => {
			render(
				<SideNav type="iconOnly">
					<SideNavItem label=" Übersicht" href="/overview" />
				</SideNav>,
			);

			const link = screen.getByRole('link', { name: 'Übersicht' });
			const monogram = link.querySelector('[aria-hidden]');
			expect(monogram).toHaveTextContent(/^Üb$/);
		});

		it('should draw no monogram in the expanded rail, where the label shows', () => {
			render(
				<SideNav>
					<SideNavItem label={HOME} href="/" />
				</SideNav>,
			);

			const link = screen.getByRole('link', { name: HOME });
			expect(link.querySelector('[aria-hidden]')).toBeNull();
		});

		it('should show the label in a tooltip on focus, without describing the item with it', () => {
			render(
				<SideNav type="iconOnly">
					<SideNavItem label={HOME} icon={HouseLineIcon} href="/" />
				</SideNav>,
			);
			const link = screen.getByRole('link', { name: HOME });
			expect(screen.queryByRole(TOOLTIP)).toBeNull();

			fireEvent.focus(link);
			expect(screen.getByRole(TOOLTIP)).toHaveTextContent(HOME);
			expect(link).not.toHaveAttribute('aria-describedby');

			fireEvent.blur(link);
			expect(screen.queryByRole(TOOLTIP)).toBeNull();
		});

		it('should dismiss a hover tooltip on Escape wherever focus is', () => {
			render(
				<SideNav type="iconOnly">
					<SideNavItem label={HOME} icon={HouseLineIcon} href="/" />
				</SideNav>,
			);

			fireEvent.mouseEnter(screen.getByRole('link', { name: HOME }));
			expect(screen.getByRole(TOOLTIP)).toHaveTextContent(HOME);

			fireEvent.keyDown(document.body, { key: 'Escape' });
			expect(screen.queryByRole(TOOLTIP)).toBeNull();
		});

		describe('with the pointer', () => {
			beforeEach(() => {
				vi.useFakeTimers();
			});
			afterEach(() => {
				vi.useRealTimers();
			});

			it('should close the tooltip shortly after the pointer leaves', () => {
				render(
					<SideNav type="iconOnly">
						<SideNavItem
							label={HOME}
							icon={HouseLineIcon}
							href="/"
						/>
					</SideNav>,
				);
				const link = screen.getByRole('link', { name: HOME });

				fireEvent.mouseEnter(link);
				fireEvent.mouseLeave(link);
				expect(screen.getByRole(TOOLTIP)).toHaveTextContent(HOME);

				elapse();
				expect(screen.queryByRole(TOOLTIP)).toBeNull();
			});

			it('should keep the tooltip while the pointer rests on it', () => {
				render(
					<SideNav type="iconOnly">
						<SideNavItem
							label={HOME}
							icon={HouseLineIcon}
							href="/"
						/>
					</SideNav>,
				);
				const link = screen.getByRole('link', { name: HOME });

				fireEvent.mouseEnter(link);
				fireEvent.mouseLeave(link);
				fireEvent.mouseEnter(screen.getByText(HOME, { ignore: 'a *' }));
				elapse();
				expect(screen.getByRole(TOOLTIP)).toBeInTheDocument();

				fireEvent.mouseLeave(screen.getByText(HOME, { ignore: 'a *' }));
				elapse();
				expect(screen.queryByRole(TOOLTIP)).toBeNull();
			});

			it('should keep a tooltip opened by focus after an earlier pointer leave', () => {
				render(
					<SideNav type="iconOnly">
						<SideNavItem
							label={HOME}
							icon={HouseLineIcon}
							href="/"
						/>
					</SideNav>,
				);
				const link = screen.getByRole('link', { name: HOME });

				fireEvent.mouseEnter(link);
				fireEvent.mouseLeave(link);
				fireEvent.focus(link);
				elapse();
				expect(screen.getByRole(TOOLTIP)).toHaveTextContent(HOME);
			});

			it('should not let tooltips trail behind the pointer', () => {
				render(
					<SideNav type="iconOnly">
						<SideNavItem
							label={HOME}
							icon={HouseLineIcon}
							href="/"
						/>
						<SideNavItem
							label={PROFILE}
							icon={HouseLineIcon}
							href={PROFILE_HREF}
						/>
					</SideNav>,
				);

				fireEvent.mouseEnter(screen.getByRole('link', { name: HOME }));
				fireEvent.mouseLeave(screen.getByRole('link', { name: HOME }));
				fireEvent.mouseEnter(
					screen.getByRole('link', { name: PROFILE }),
				);

				expect(screen.getAllByRole(TOOLTIP)).toHaveLength(1);
				expect(screen.getByRole(TOOLTIP)).toHaveTextContent(PROFILE);
			});

			it('should keep a tooltip held by focus when the pointer crosses the row', () => {
				render(
					<SideNav type="iconOnly">
						<SideNavItem
							label={HOME}
							icon={HouseLineIcon}
							href="/"
						/>
					</SideNav>,
				);
				const link = screen.getByRole('link', { name: HOME });

				fireEvent.focus(link);
				fireEvent.mouseEnter(link);
				fireEvent.mouseLeave(link);
				elapse();
				expect(screen.getByRole(TOOLTIP)).toHaveTextContent(HOME);

				fireEvent.blur(link);
				expect(screen.queryByRole(TOOLTIP)).toBeNull();
			});

			it('should keep a tooltip held by the pointer when focus leaves', () => {
				render(
					<SideNav type="iconOnly">
						<SideNavItem
							label={HOME}
							icon={HouseLineIcon}
							href="/"
						/>
					</SideNav>,
				);
				const link = screen.getByRole('link', { name: HOME });

				fireEvent.mouseEnter(link);
				fireEvent.focus(link);
				fireEvent.blur(link);
				elapse();
				expect(screen.getByRole(TOOLTIP)).toHaveTextContent(HOME);
			});

			it('should keep a tooltip the pointer rests on when focus leaves the row', () => {
				render(
					<SideNav type="iconOnly">
						<SideNavItem
							label={HOME}
							icon={HouseLineIcon}
							href="/"
						/>
					</SideNav>,
				);
				const link = screen.getByRole('link', { name: HOME });

				fireEvent.focus(link);
				const surface = screen.getByText(HOME, { ignore: 'a *' });
				fireEvent.mouseEnter(surface);
				fireEvent.blur(link);
				elapse();
				expect(screen.getByRole(TOOLTIP)).toHaveTextContent(HOME);

				fireEvent.mouseLeave(surface);
				elapse();
				expect(screen.queryByRole(TOOLTIP)).toBeNull();
			});

			it('should put the tooltip away when the item is activated', () => {
				const onClick = vi.fn();
				render(
					<SideNav type="iconOnly">
						<SideNavItem
							label={HOME}
							icon={HouseLineIcon}
							onClick={onClick}
						/>
					</SideNav>,
				);
				const button = screen.getByRole('button', { name: HOME });

				fireEvent.mouseEnter(button);
				fireEvent.focus(button);
				expect(screen.getByRole(TOOLTIP)).toHaveTextContent(HOME);

				fireEvent.click(button);
				expect(onClick).toHaveBeenCalledTimes(1);
				expect(screen.queryByRole(TOOLTIP)).toBeNull();
			});

			it('should leave a tooltip held by focus when another row is hovered', () => {
				render(
					<SideNav type="iconOnly">
						<SideNavItem
							label={HOME}
							icon={HouseLineIcon}
							href="/"
						/>
						<SideNavItem
							label={PROFILE}
							icon={HouseLineIcon}
							href={PROFILE_HREF}
						/>
					</SideNav>,
				);

				fireEvent.focus(screen.getByRole('link', { name: HOME }));
				fireEvent.mouseEnter(
					screen.getByRole('link', { name: PROFILE }),
				);

				expect(screen.getAllByRole(TOOLTIP)).toHaveLength(2);
			});

			it('should show the label of a disabled item', () => {
				render(
					<SideNav type="iconOnly">
						<SideNavItem
							label={HOME}
							icon={HouseLineIcon}
							disabled
						/>
					</SideNav>,
				);

				fireEvent.mouseEnter(
					screen.getByRole('button', { name: HOME }),
				);
				expect(screen.getByRole(TOOLTIP)).toHaveTextContent(HOME);
			});
		});

		it('should close the tooltip when the rail expands and the label shows', () => {
			const rail = (type: 'iconOnly' | 'textIcon') => (
				<SideNav type={type}>
					<SideNavItem label={HOME} icon={HouseLineIcon} href="/" />
				</SideNav>
			);
			const { rerender } = render(rail('iconOnly'));

			fireEvent.focus(screen.getByRole('link', { name: HOME }));
			expect(screen.getByRole(TOOLTIP)).toHaveTextContent(HOME);

			rerender(rail('textIcon'));
			expect(screen.queryByRole(TOOLTIP)).toBeNull();
		});
	});

	describe('inside a section', () => {
		const rail = (open: boolean) => (
			<SideNav type="iconOnly">
				<SideNavSection
					label={SETTINGS}
					icon={HouseLineIcon}
					open={open}
				>
					<SideNavItem
						label={PROFILE}
						icon={HouseLineIcon}
						href={PROFILE_HREF}
					/>
				</SideNavSection>
			</SideNav>
		);

		it('should put a tooltip away when its section closes', () => {
			const { rerender } = render(rail(true));

			fireEvent.mouseEnter(screen.getByRole('link', { name: PROFILE }));
			expect(screen.getByRole(TOOLTIP)).toHaveTextContent(PROFILE);

			rerender(rail(false));
			expect(screen.queryByRole(TOOLTIP)).toBeNull();
		});
	});

	describe('expanded rail', () => {
		it('should not show a tooltip for a label shown in full', () => {
			render(
				<SideNav type="textIcon">
					<SideNavItem label={HOME} icon={HouseLineIcon} href="/" />
				</SideNav>,
			);

			fireEvent.focus(screen.getByRole('link', { name: HOME }));
			expect(screen.queryByRole(TOOLTIP)).toBeNull();
		});

		it('should show a cut label in full in a tooltip', () => {
			render(
				<SideNav type="textIcon">
					<SideNavItem label={HOME} icon={HouseLineIcon} href="/" />
				</SideNav>,
			);
			const link = screen.getByRole('link', { name: HOME });
			// jsdom lays nothing out, so stand in for a label wider than its box.
			const label = screen.getByText(HOME);
			Object.defineProperty(label, 'scrollWidth', { value: 300 });
			Object.defineProperty(label, 'clientWidth', { value: 200 });

			fireEvent.focus(link);
			expect(screen.getByRole(TOOLTIP)).toHaveTextContent(HOME);
			expect(link).not.toHaveAttribute('aria-describedby');
		});
	});
});
