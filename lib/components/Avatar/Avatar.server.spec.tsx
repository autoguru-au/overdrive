// @vitest-environment node
import React from 'react';
import { renderToString } from 'react-dom/server';

import { Avatar } from '.';

describe('<Avatar /> on a server', () => {
	it('should run with no browser to lean on', () => {
		expect(globalThis.window).toBeUndefined();
		expect(globalThis.document).toBeUndefined();
	});

	it('should import and render without a browser', () => {
		const markup = renderToString(
			<Avatar
				initials="JL"
				label="Jordan Lee"
				src="https://example.com/portrait.jpg"
			/>,
		);

		expect(markup).toContain('data-image-state="loading"');
		expect(markup).toContain('loading="lazy"');
		expect(markup).toContain('JL');
	});
});
