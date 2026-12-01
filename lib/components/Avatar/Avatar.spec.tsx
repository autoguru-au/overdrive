import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { flushSync } from 'react-dom';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { vi } from 'vitest';

import { Avatar } from '.';

const SRC = 'https://example.com/portrait.jpg';
const OTHER_SRC = 'https://example.com/other.jpg';
const INITIALS = 'JL';
const LABEL = 'Jordan Lee';
const IMAGE_STATE = 'data-image-state';
const ARIA_HIDDEN = 'aria-hidden';

const TestIcon = (
	<svg
		data-testid="test-icon"
		viewBox="0 0 16 16"
		xmlns="http://www.w3.org/2000/svg"
	/>
);

// An avatar with no label is hidden from assistive technology and has no
// role, so most tests have to find it by its test id. A labelled avatar is
// found by its name.
const root = () => screen.getByTestId('avatar');
const named = () => screen.getByRole('img', { name: LABEL });
const image = () => root().querySelector('img');
const defaultIcon = () =>
	root().querySelector('[data-od-component="icon"] svg');

/**
 * Puts every image in the state of one that settled before React was
 * listening: complete, with the events already gone.
 */
const settleEarly = ({
	naturalWidth,
	decode,
}: {
	naturalWidth: number;
	decode: () => Promise<void>;
}) => {
	vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(
		true,
	);
	vi.spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get').mockReturnValue(
		naturalWidth,
	);
	// jsdom has no `decode`.
	HTMLImageElement.prototype.decode = decode;
};

describe('<Avatar />', () => {
	afterEach(() => {
		vi.restoreAllMocks();
		// `settleEarly` adds it; jsdom has none of its own.
		Reflect.deleteProperty(HTMLImageElement.prototype, 'decode');
	});

	it('should not throw', () => {
		expect(() => render(<Avatar />)).not.toThrow();
	});

	it('should match the snapshot', () => {
		expect(
			render(
				<Avatar
					initials={INITIALS}
					label={LABEL}
					src={SRC}
					testId="avatar"
				/>,
			).container.firstChild,
		).toMatchSnapshot();
	});

	it('should set the component name, test id and class name on the root', () => {
		render(<Avatar className="custom" testId="avatar" />);

		expect(root()).toHaveAttribute('data-od-component', 'avatar');
		expect(root()).toHaveClass('custom');
		expect(Avatar.displayName).toBe('Avatar');
	});

	describe('fallback order', () => {
		it('should show the image over the initials while it loads', () => {
			render(
				<Avatar
					icon={TestIcon}
					initials={INITIALS}
					src={SRC}
					testId="avatar"
				/>,
			);

			expect(image()).toHaveAttribute('src', SRC);
			expect(root()).toHaveAttribute(IMAGE_STATE, 'loading');
			expect(root()).toHaveTextContent(INITIALS);
			expect(screen.queryByTestId('test-icon')).not.toBeInTheDocument();
		});

		it('should keep the image once it has loaded', () => {
			render(<Avatar initials={INITIALS} src={SRC} testId="avatar" />);

			fireEvent.load(image()!);

			expect(image()).toBeInTheDocument();
			expect(root()).toHaveAttribute(IMAGE_STATE, 'loaded');
		});

		it('should take the fallback away once the image has loaded', () => {
			render(
				<Avatar
					icon={TestIcon}
					initials={INITIALS}
					src={SRC}
					testId="avatar"
				/>,
			);

			fireEvent.load(image()!);

			expect(root()).toHaveTextContent('');
			expect(screen.queryByTestId('test-icon')).not.toBeInTheDocument();
		});

		it('should fall back to the initials when the image fails', () => {
			render(
				<Avatar
					icon={TestIcon}
					initials={INITIALS}
					src={SRC}
					testId="avatar"
				/>,
			);

			fireEvent.error(image()!);

			expect(image()).not.toBeInTheDocument();
			expect(root()).toHaveAttribute(IMAGE_STATE, 'error');
			expect(root()).toHaveTextContent(INITIALS);
			expect(screen.queryByTestId('test-icon')).not.toBeInTheDocument();
		});

		it('should fall back to the icon when the image fails and there are no initials', () => {
			render(<Avatar icon={TestIcon} src={SRC} testId="avatar" />);

			fireEvent.error(image()!);

			expect(image()).not.toBeInTheDocument();
			expect(screen.getByTestId('test-icon')).toBeInTheDocument();
		});

		it('should show the initials when there is no image', () => {
			render(
				<Avatar icon={TestIcon} initials={INITIALS} testId="avatar" />,
			);

			expect(image()).not.toBeInTheDocument();
			expect(root()).not.toHaveAttribute(IMAGE_STATE);
			expect(root()).toHaveTextContent(INITIALS);
			expect(screen.queryByTestId('test-icon')).not.toBeInTheDocument();
		});

		it('should show the default icon when it is given nothing', () => {
			render(<Avatar testId="avatar" />);

			expect(defaultIcon()).toBeInTheDocument();
			expect(root()).toHaveTextContent('');
		});

		it('should treat blank initials as no initials', () => {
			render(<Avatar icon={TestIcon} initials="  " testId="avatar" />);

			expect(screen.getByTestId('test-icon')).toBeInTheDocument();
		});

		it('should start over when the image changes', () => {
			const { rerender } = render(
				<Avatar initials={INITIALS} src={SRC} testId="avatar" />,
			);

			fireEvent.error(image()!);
			expect(image()).not.toBeInTheDocument();

			rerender(
				<Avatar initials={INITIALS} src={OTHER_SRC} testId="avatar" />,
			);

			expect(image()).toHaveAttribute('src', OTHER_SRC);
			expect(root()).toHaveAttribute(IMAGE_STATE, 'loading');
		});

		it('should give a new image a new element', () => {
			const { rerender } = render(<Avatar src={SRC} testId="avatar" />);
			const first = image()!;

			fireEvent.load(first);
			rerender(<Avatar src={OTHER_SRC} testId="avatar" />);

			expect(image()).not.toBe(first);
			expect(image()).toHaveAttribute('src', OTHER_SRC);
			expect(root()).toHaveAttribute(IMAGE_STATE, 'loading');
		});

		it('should try a failed image again when it comes back', () => {
			const { rerender } = render(<Avatar src={SRC} testId="avatar" />);

			fireEvent.error(image()!);
			rerender(<Avatar src={OTHER_SRC} testId="avatar" />);
			rerender(<Avatar src={SRC} testId="avatar" />);

			expect(image()).toHaveAttribute('src', SRC);
			expect(root()).toHaveAttribute(IMAGE_STATE, 'loading');
		});

		it('should load an image again after it was taken away', () => {
			const { rerender } = render(
				<Avatar initials={INITIALS} src={SRC} testId="avatar" />,
			);

			fireEvent.load(image()!);
			rerender(<Avatar initials={INITIALS} testId="avatar" />);
			rerender(<Avatar initials={INITIALS} src={SRC} testId="avatar" />);

			expect(root()).toHaveAttribute(IMAGE_STATE, 'loading');
			expect(root()).toHaveTextContent(INITIALS);
		});
	});

	describe('type', () => {
		it('should skip the image when the type is initials', () => {
			render(
				<Avatar
					initials={INITIALS}
					src={SRC}
					testId="avatar"
					type="initials"
				/>,
			);

			expect(image()).not.toBeInTheDocument();
			expect(root()).not.toHaveAttribute(IMAGE_STATE);
			expect(root()).toHaveTextContent(INITIALS);
		});

		it('should skip the image and the initials when the type is icon', () => {
			render(
				<Avatar
					icon={TestIcon}
					initials={INITIALS}
					src={SRC}
					testId="avatar"
					type="icon"
				/>,
			);

			expect(image()).not.toBeInTheDocument();
			expect(root()).toHaveTextContent('');
			expect(screen.getByTestId('test-icon')).toBeInTheDocument();
		});

		it('should show the icon when the type is initials and there are no initials', () => {
			render(
				<Avatar
					icon={TestIcon}
					src={SRC}
					testId="avatar"
					type="initials"
				/>,
			);

			expect(image()).not.toBeInTheDocument();
			expect(screen.getByTestId('test-icon')).toBeInTheDocument();
		});

		it('should try a failed image again when the type returns to profilePic', () => {
			const { rerender } = render(<Avatar src={SRC} testId="avatar" />);

			fireEvent.error(image()!);
			rerender(<Avatar src={SRC} testId="avatar" type="icon" />);
			rerender(<Avatar src={SRC} testId="avatar" />);

			expect(image()).toHaveAttribute('src', SRC);
			expect(root()).toHaveAttribute(IMAGE_STATE, 'loading');
		});
	});

	it('should never derive initials from the label', () => {
		render(<Avatar label={LABEL} testId="avatar" />);

		expect(root()).toHaveTextContent('');
		expect(defaultIcon()).toBeInTheDocument();
	});

	describe('initials that do not fit', () => {
		it.each(['ÄÖÜẞ', '山田太郎', 'JLK'])(
			'should show the icon in place of %j, and never part of it',
			(initials) => {
				render(<Avatar initials={initials} testId="avatar" />);

				expect(root().textContent).toBe('');
				expect(root().querySelector('svg')).toBeInTheDocument();
			},
		);

		it('should not count the space around the initials', () => {
			render(<Avatar initials="  JL  " testId="avatar" />);

			expect(root().textContent).toBe('JL');
		});

		it('should count a letter and its combining accents as one character', () => {
			// Each letter is followed by a combining acute accent.
			const [e, x, z] = ['e\u0301', 'x\u0301', 'z\u0301'];
			const { rerender } = render(
				<Avatar initials={e + x} testId="avatar" />,
			);

			expect(root().textContent).toBe(e + x);

			rerender(<Avatar initials={e + x + z} testId="avatar" />);

			expect(root().textContent).toBe('');
		});

		it('should count a joined emoji as one character', () => {
			const family = '👩‍👩‍👧';

			render(<Avatar initials={`${family}A`} testId="avatar" />);

			expect(root().textContent).toBe(`${family}A`);
		});

		it('should draw one or two characters as they are', () => {
			const { rerender } = render(
				<Avatar initials="J" testId="avatar" />,
			);

			expect(root().textContent).toBe('J');

			rerender(<Avatar initials={INITIALS} testId="avatar" />);

			expect(root().textContent).toBe(INITIALS);
		});
	});

	describe('accessibility', () => {
		it('should be a named image when it has a label', () => {
			render(<Avatar initials={INITIALS} label={LABEL} src={SRC} />);

			const avatar = screen.getByRole('img', { name: LABEL });

			expect(avatar).not.toHaveAttribute(ARIA_HIDDEN);
			// The root carries the name, so the image inside stays empty.
			expect(avatar.querySelector('img')).toHaveAttribute('alt', '');
		});

		it('should be hidden from assistive technology without a label', () => {
			render(<Avatar initials={INITIALS} src={SRC} testId="avatar" />);

			expect(root()).toHaveAttribute(ARIA_HIDDEN, 'true');
			expect(root()).not.toHaveAttribute('role');
			expect(root()).not.toHaveAttribute('aria-label');
			expect(screen.queryByRole('img')).not.toBeInTheDocument();
			expect(image()).toHaveAttribute('alt', '');
		});

		it('should treat a blank label as no label', () => {
			render(<Avatar initials={INITIALS} label="  " testId="avatar" />);

			expect(root()).toHaveAttribute(ARIA_HIDDEN, 'true');
			expect(root()).not.toHaveAttribute('role');
			expect(root()).not.toHaveAttribute('aria-label');
		});

		it('should keep its name when the image fails', () => {
			render(<Avatar initials={INITIALS} label={LABEL} src={SRC} />);

			const avatar = screen.getByRole('img', { name: LABEL });
			fireEvent.error(avatar.querySelector('img')!);

			expect(screen.getByRole('img', { name: LABEL })).toHaveTextContent(
				INITIALS,
			);
		});
	});

	describe('root and frame', () => {
		it('should hold what it shows in a frame inside the root', () => {
			render(<Avatar initials={INITIALS} testId="avatar" />);

			const frame = root().firstElementChild!;

			expect(root().children).toHaveLength(1);
			expect(frame.tagName).toBe('SPAN');
			expect(frame).toHaveTextContent(INITIALS);
		});

		it('should keep the root as the named element when it is padded', () => {
			render(
				<Avatar
					padded
					className="custom"
					initials={INITIALS}
					label={LABEL}
					src={SRC}
					testId="avatar"
				/>,
			);

			const frame = root().firstElementChild!;

			expect(root().children).toHaveLength(1);
			expect(root()).toHaveClass('custom');
			expect(root()).toHaveAttribute('role', 'img');
			expect(frame).toContainElement(image());
			expect(frame).toHaveTextContent(INITIALS);
		});

		it('should keep the image and its outcome when the padding changes', () => {
			const { rerender } = render(<Avatar src={SRC} testId="avatar" />);
			const loaded = image()!;
			const bare = root().className;

			fireEvent.load(loaded);
			rerender(<Avatar padded src={SRC} testId="avatar" />);

			expect(root().className).not.toBe(bare);
			expect(image()).toBe(loaded);
			expect(root()).toHaveAttribute(IMAGE_STATE, 'loaded');
		});
	});

	describe('an image that settled before React was listening', () => {
		it('should read an image that has a width as loaded', async () => {
			const decode = vi.fn(() => Promise.resolve());
			settleEarly({ naturalWidth: 96, decode });

			render(<Avatar initials={INITIALS} src={SRC} testId="avatar" />);
			await act(async () => {});

			expect(root()).toHaveAttribute(IMAGE_STATE, 'loaded');
			expect(decode).not.toHaveBeenCalled();
		});

		it('should read an image with no width that decodes as loaded', async () => {
			settleEarly({ naturalWidth: 0, decode: () => Promise.resolve() });

			render(<Avatar initials={INITIALS} src={SRC} testId="avatar" />);
			await act(async () => {});

			expect(root()).toHaveAttribute(IMAGE_STATE, 'loaded');
			expect(image()).toBeInTheDocument();
		});

		it('should read an image with no width that does not decode as failed', async () => {
			settleEarly({
				naturalWidth: 0,
				decode: () => Promise.reject(new Error('broken')),
			});

			render(<Avatar initials={INITIALS} src={SRC} testId="avatar" />);
			await act(async () => {});

			expect(root()).toHaveAttribute(IMAGE_STATE, 'error');
			expect(image()).not.toBeInTheDocument();
			expect(root()).toHaveTextContent(INITIALS);
		});

		it('should ignore an answer that arrives after the image has changed', async () => {
			let fail!: (reason: Error) => void;
			const slow = new Promise<void>((_resolve, reject) => {
				fail = reject;
			});
			settleEarly({ naturalWidth: 0, decode: () => slow });

			const { rerender } = render(
				<Avatar initials={INITIALS} src={SRC} testId="avatar" />,
			);

			settleEarly({ naturalWidth: 96, decode: () => Promise.resolve() });
			rerender(
				<Avatar initials={INITIALS} src={OTHER_SRC} testId="avatar" />,
			);
			await act(async () => {
				fail(new Error('broken'));
			});

			expect(image()).toHaveAttribute('src', OTHER_SRC);
			expect(root()).toHaveAttribute(IMAGE_STATE, 'loaded');
		});

		it('should ignore an answer for an image that was taken away and put back', async () => {
			let fail!: (reason: Error) => void;
			const slow = new Promise<void>((_resolve, reject) => {
				fail = reject;
			});
			settleEarly({ naturalWidth: 0, decode: () => slow });

			const { rerender } = render(<Avatar src={SRC} testId="avatar" />);

			rerender(<Avatar src={SRC} testId="avatar" type="icon" />);
			settleEarly({ naturalWidth: 96, decode: () => Promise.resolve() });
			rerender(<Avatar src={SRC} testId="avatar" />);
			await act(async () => {
				fail(new Error('broken'));
			});

			expect(image()).toHaveAttribute('src', SRC);
			expect(root()).toHaveAttribute(IMAGE_STATE, 'loaded');
		});

		it('should ignore an answer already on its way to an image that was taken away and put back', async () => {
			let fail!: (reason: Error) => void;
			const slow = new Promise<void>((_resolve, reject) => {
				fail = reject;
			});
			settleEarly({ naturalWidth: 0, decode: () => slow });

			const { rerender } = render(<Avatar src={SRC} testId="avatar" />);

			await act(async () => {
				// The answer reaches React, which has yet to act on it.
				fail(new Error('broken'));
				await slow.catch(() => {});
				await Promise.resolve();

				// Two urgent changes get in first. The image that comes
				// back is new, and still loading.
				vi.restoreAllMocks();
				flushSync(() =>
					rerender(<Avatar src={SRC} testId="avatar" type="icon" />),
				);
				flushSync(() => rerender(<Avatar src={SRC} testId="avatar" />));
			});

			expect(image()).toHaveAttribute('src', SRC);
			expect(root()).toHaveAttribute(IMAGE_STATE, 'loading');
		});

		it('should count only the last answer under StrictMode', async () => {
			// StrictMode runs the effect, cleans it up and runs it again.
			// No width sends each run to `decode()`. The first run's
			// answer comes last, and says the opposite.
			const answers: PromiseWithResolvers<void>[] = [];
			const decode = vi.fn(() => {
				const answer = Promise.withResolvers<void>();
				answers.push(answer);

				return answer.promise;
			});
			settleEarly({ naturalWidth: 0, decode });

			// The mode has to wrap the whole tree to replay effects on mount.
			render(<Avatar initials={INITIALS} src={SRC} testId="avatar" />, {
				reactStrictMode: true,
			});

			expect(decode).toHaveBeenCalledTimes(2);

			await act(async () => {
				answers[1].resolve();
			});
			await act(async () => {
				answers[0].reject(new Error('broken'));
			});

			expect(root()).toHaveAttribute(IMAGE_STATE, 'loaded');
			expect(image()).toBeInTheDocument();
		});
	});

	describe('server rendering', () => {
		const element = (
			<Avatar
				initials={INITIALS}
				label={LABEL}
				src={SRC}
				testId="avatar"
			/>
		);

		it('should render the fallback under an image that is still loading', () => {
			const container = document.createElement('div');
			container.innerHTML = renderToString(element);

			const avatar = container.querySelector(
				'[data-od-component="avatar"]',
			)!;

			expect(avatar).toHaveAttribute(IMAGE_STATE, 'loading');
			expect(avatar).toHaveTextContent(INITIALS);
			expect(avatar.querySelector('img')).toHaveAttribute('src', SRC);
		});

		it('should not ask the browser to preload the image', () => {
			const container = document.createElement('div');
			container.innerHTML = renderToString(element);

			expect(container.querySelector('link')).not.toBeInTheDocument();
			expect(container.querySelector('img')).toHaveAttribute(
				'loading',
				'lazy',
			);
		});

		describe('hydration', () => {
			let container: HTMLDivElement;
			let unmount: () => void;

			const hydrate = async () => {
				const consoleError = vi
					.spyOn(console, 'error')
					.mockImplementation(() => {});
				const onRecoverableError = vi.fn();
				const hydrated = await act(async () =>
					hydrateRoot(container, element, { onRecoverableError }),
				);
				unmount = () => act(() => hydrated.unmount());

				return { consoleError, onRecoverableError };
			};

			beforeEach(() => {
				container = document.createElement('div');
				container.innerHTML = renderToString(element);
				document.body.append(container);
			});

			afterEach(() => {
				unmount();
				container.remove();
			});

			it('should hydrate without a mismatch', async () => {
				const { consoleError, onRecoverableError } = await hydrate();

				expect(onRecoverableError).not.toHaveBeenCalled();
				expect(consoleError).not.toHaveBeenCalled();
				expect(named()).toHaveAttribute(IMAGE_STATE, 'loading');
			});

			it('should read an image that loaded before hydration', async () => {
				settleEarly({
					naturalWidth: 96,
					decode: () => Promise.resolve(),
				});

				const served = container.querySelector('img');
				const { consoleError, onRecoverableError } = await hydrate();

				expect(onRecoverableError).not.toHaveBeenCalled();
				expect(consoleError).not.toHaveBeenCalled();
				expect(named()).toHaveAttribute(IMAGE_STATE, 'loaded');
				expect(named().querySelector('img')).toBe(served);
				expect(named()).toHaveTextContent('');
			});

			it('should read an image that failed before hydration', async () => {
				settleEarly({
					naturalWidth: 0,
					decode: () => Promise.reject(new Error('broken')),
				});

				const served = container.firstElementChild;
				const { consoleError, onRecoverableError } = await hydrate();

				expect(onRecoverableError).not.toHaveBeenCalled();
				expect(consoleError).not.toHaveBeenCalled();
				expect(named()).toBe(served);
				expect(named()).toHaveAttribute(IMAGE_STATE, 'error');
				expect(named().querySelector('img')).not.toBeInTheDocument();
				expect(named()).toHaveTextContent(INITIALS);
			});
		});
	});
});
