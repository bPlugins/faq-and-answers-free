import { createRoot } from 'react-dom/client';

import './dashboard.scss';
import App from './Component/App';
import { dashboardInfo } from './utils/data';

// Reads the JSON printed on the container, renders into it, then removes the attribute
const mount = (id, render) => {
	const el = document.getElementById(id);

	// Nothing to mount on this screen
	if (!el) {
		return;
	}

	let info = {};
	try {
		const raw = el.dataset.info;
		if (raw && raw !== 'undefined' && raw !== '') {
			info = JSON.parse(raw);
		}
	} catch (e) {
		// eslint-disable-next-line no-console
		console.warn('Awesome FAQ: Invalid data JSON', e);
	}

	createRoot(el).render(render(info));

	el.removeAttribute('data-info');
};

document.addEventListener('DOMContentLoaded', () => {
	mount('afaqDashboard', info => <App {...dashboardInfo(info)} />);
});
