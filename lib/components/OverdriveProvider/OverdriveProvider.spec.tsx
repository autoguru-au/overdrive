import { render, screen } from '@testing-library/react';
import React from 'react';
import { useLocale } from 'react-aria';
import { describe, expect, it } from 'vitest';

import {
	accessibleFocusRing,
	legacyFocusRing,
} from '../../styles/focusRing.css';
import { Portal } from '../Portal/Portal';

import { OverdriveProvider, useTheme } from './OverdriveProvider';

// Test component to verify provider context
const TestComponent = () => {
	const theme = useTheme();
	return <div data-testid="themed-component">Theme: {theme.themeName}</div>;
};

const providerOf = (name: string) =>
	screen
		.getByRole('button', { name })
		.closest('[data-od-component="provider"]');

describe('<OverdriveProvider />', () => {
	it('should provide theme context to children', () => {
		render(
			<OverdriveProvider>
				<TestComponent />
			</OverdriveProvider>,
		);

		const component = screen.getByTestId('themed-component');
		expect(component).toBeInTheDocument();
		expect(component).toHaveTextContent('Theme:');
	});

	it('should render children correctly', () => {
		render(
			<OverdriveProvider>
				<div data-testid="child-element">Child content</div>
			</OverdriveProvider>,
		);

		const child = screen.getByTestId('child-element');
		expect(child).toBeInTheDocument();
		expect(child).toHaveTextContent('Child content');
	});

	it('should accept custom theme prop', () => {
		// Simple test that just verifies the provider accepts the theme prop
		render(
			<OverdriveProvider theme={undefined}>
				<div data-testid="themed-content">Themed content</div>
			</OverdriveProvider>,
		);

		const content = screen.getByTestId('themed-content');
		expect(content).toBeInTheDocument();
	});

	it('should handle portal mount point prop', () => {
		const portalRef = { current: null };

		render(
			<OverdriveProvider portalMountPoint={portalRef}>
				<div data-testid="portal-test">Portal test</div>
			</OverdriveProvider>,
		);

		const element = screen.getByTestId('portal-test');
		expect(element).toBeInTheDocument();
	});

	it('should support noBodyLevelTheming prop', () => {
		render(
			<OverdriveProvider noBodyLevelTheming>
				<div data-testid="no-body-theming">No body theming</div>
			</OverdriveProvider>,
		);

		const element = screen.getByTestId('no-body-theming');
		expect(element).toBeInTheDocument();
	});

	it('should provide locale to React Aria context when locale prop is set', () => {
		const LocaleDisplay = () => {
			const { locale } = useLocale();
			return <div data-testid="locale-display">{locale}</div>;
		};

		render(
			<OverdriveProvider locale="en-AU">
				<LocaleDisplay />
			</OverdriveProvider>,
		);

		expect(screen.getByTestId('locale-display')).toHaveTextContent('en-AU');
	});

	it('should auto-detect locale from window.i18next when no prop is passed', () => {
		const LocaleDisplay = () => {
			const { locale } = useLocale();
			return <div data-testid="locale-display">{locale}</div>;
		};

		(globalThis as any).i18next = { language: 'en' };

		render(
			<OverdriveProvider>
				<LocaleDisplay />
			</OverdriveProvider>,
		);

		expect(screen.getByTestId('locale-display')).toHaveTextContent('en-AU');

		delete (globalThis as any).i18next;
	});

	it('should fall back to browser default when no locale prop and no i18next', () => {
		const LocaleDisplay = () => {
			const { locale } = useLocale();
			return <div data-testid="locale-display">{locale}</div>;
		};

		delete (globalThis as any).i18next;

		render(
			<OverdriveProvider>
				<LocaleDisplay />
			</OverdriveProvider>,
		);

		expect(screen.getByTestId('locale-display')).toHaveTextContent(
			navigator.language,
		);
	});

	describe('colour overrides', () => {
		const providerStyle = (colorOverrides: Record<string, string>) => {
			const { container } = render(
				<OverdriveProvider colorOverrides={colorOverrides}>
					<div />
				</OverdriveProvider>,
			);
			// The test setup mounts its own provider, so match on the one
			// carrying inline vars rather than the outermost. Read the attribute
			// rather than `.style.cssText` — jsdom omits custom properties there.
			return (
				container
					.querySelector<HTMLElement>(
						'[data-od-component="provider"][style]',
					)
					?.getAttribute('style') ?? ''
			);
		};

		it('brands the accent and the outlined button from the primary background', () => {
			const style = providerStyle({ primaryBackground: '#6d39a8' });

			expect(style).toContain('--od-color-brand-solid: #6d39a8');
			expect(style).toContain(
				'--od-color-button-primary-outlined-border: #6d39a8',
			);
		});

		it('leaves links and focus rings alone until linkColor is passed', () => {
			expect(
				providerStyle({ primaryBackground: '#6d39a8' }),
			).not.toContain('--od-colours-foreground-link');

			expect(providerStyle({ linkColor: '#6d39a8' })).toContain(
				'--od-colours-foreground-link: #6d39a8',
			);
		});
	});

	describe('accessibleFocusRing', () => {
		it('leaves the legacy ring in place unless opted in', () => {
			render(
				<OverdriveProvider>
					<button type="button">Default</button>
				</OverdriveProvider>,
			);

			expect(providerOf('Default')).not.toHaveClass(accessibleFocusRing);
		});

		it('applies the accessible ring to the provider when opted in', () => {
			render(
				<OverdriveProvider accessibleFocusRing>
					<button type="button">Opted in</button>
				</OverdriveProvider>,
			);

			expect(providerOf('Opted in')).toHaveClass(accessibleFocusRing);
		});

		it('carries the accessible ring into portals', () => {
			render(
				<OverdriveProvider accessibleFocusRing>
					<Portal>
						<button type="button">In a portal</button>
					</Portal>
				</OverdriveProvider>,
			);

			expect(
				screen.getByRole('button', { name: 'In a portal' })
					.parentElement,
			).toHaveClass(accessibleFocusRing);
		});

		it('adds no ring class when no provider opted in', () => {
			render(
				<OverdriveProvider>
					<OverdriveProvider>
						<button type="button">Nested default</button>
					</OverdriveProvider>
				</OverdriveProvider>,
			);

			expect(providerOf('Nested default')).not.toHaveClass(
				legacyFocusRing,
			);
		});

		it('resets to the legacy ring in a nested provider that did not opt in', () => {
			render(
				<OverdriveProvider accessibleFocusRing>
					<OverdriveProvider>
						<button type="button">Nested</button>
						<Portal>
							<button type="button">Nested portal</button>
						</Portal>
					</OverdriveProvider>
				</OverdriveProvider>,
			);

			expect(providerOf('Nested')).toHaveClass(legacyFocusRing);
			expect(
				screen.getByRole('button', { name: 'Nested portal' })
					.parentElement,
			).toHaveClass(legacyFocusRing);
		});

		it('re-declares the accessible ring in a nested provider that opted in', () => {
			render(
				<OverdriveProvider accessibleFocusRing>
					<OverdriveProvider accessibleFocusRing>
						<button type="button">Nested opted in</button>
					</OverdriveProvider>
				</OverdriveProvider>,
			);

			expect(providerOf('Nested opted in')).toHaveClass(
				accessibleFocusRing,
			);
		});

		it('leaves the body alone so another app on the page keeps its ring', () => {
			render(
				<>
					<OverdriveProvider accessibleFocusRing>
						<button type="button">Opted in</button>
					</OverdriveProvider>
					<OverdriveProvider>
						<button type="button">Sibling</button>
					</OverdriveProvider>
				</>,
			);

			expect(document.body).not.toHaveClass(accessibleFocusRing);
			expect(providerOf('Sibling')).not.toHaveClass(accessibleFocusRing);
		});

		it('scopes a portal without a themed wrapper to the accessible ring', () => {
			render(
				<OverdriveProvider accessibleFocusRing>
					<Portal noThemedWrapper>
						<button type="button">Unwrapped</button>
					</Portal>
				</OverdriveProvider>,
			);

			expect(
				screen.getByRole('button', { name: 'Unwrapped' }).parentElement,
			).toHaveClass(accessibleFocusRing);
		});

		it('adds nothing around a portal without a themed wrapper by default', () => {
			render(
				<OverdriveProvider>
					<Portal noThemedWrapper>
						<button type="button">Bare</button>
					</Portal>
				</OverdriveProvider>,
			);

			expect(
				screen.getByRole('button', { name: 'Bare' }).parentElement,
			).toBe(document.body);
		});
	});
});
