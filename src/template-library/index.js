import { subscribe } from '@wordpress/data';
import domReady from '@wordpress/dom-ready';
import { createRoot } from 'react-dom/client';

import './style.scss';
import TemplateLibrary from './TemplateLibrary';
import { prefix } from '../utils/data';

const MOUNT_CLASS = `${prefix}TemplateLibrary`;

/**
 * Puts the Template Library button in the editor's top toolbar.
 *
 * The toolbar is React's, and it is torn down and rebuilt as the editor
 * changes mode — so the button is rendered once into a detached element and
 * that same element is re-attached whenever it goes missing. Re-rendering it
 * each time would throw away any open modal along with it.
 */
const mountTemplateLibrary = () => {
	const wrap = document.createElement('div');
	wrap.classList.add(MOUNT_CLASS);

	createRoot(wrap).render(<TemplateLibrary />);

	subscribe(() => {
		// A tick behind the store, so the toolbar this reads has finished the
		// render that the change caused.
		setTimeout(() => {
			const toolbar = document.querySelector('.edit-post-header-toolbar, .editor-header__toolbar');

			if (toolbar && !toolbar.querySelector(`.${MOUNT_CLASS}`)) {
				toolbar.appendChild(wrap);
			}
		}, 1);
	});
};

domReady(mountTemplateLibrary);
