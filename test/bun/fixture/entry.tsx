import '@autoguru/overdrive/compiled/styles.css';

import { Button, OverdriveProvider } from '@autoguru/overdrive/compiled';
import React from 'react';
import { createRoot } from 'react-dom/client';

const container = document.querySelector('#root');
if (container) {
	createRoot(container).render(
		<OverdriveProvider>
			<Button variant="primary">Hello</Button>
		</OverdriveProvider>,
	);
}
