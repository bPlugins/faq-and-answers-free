import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import ThemeSwitch from './Components/Common/themes/ThemeSwitch/ThemeSwitch';
import { renderFaqSchema } from './Components/Frontend/Schema';

/**
 * Mount the generated <style> tag and the theme for one block.
 *
 * A wrapper whose attributes cannot be read is reported and skipped, so one
 * broken block never stops the others on the page from rendering.
 *
 * @param {HTMLElement} blockEl The block wrapper.
 */
const renderBlock = (blockEl) => {
	if (blockEl.dataset.afaqRendered) {
		return;
	}

	const raw = blockEl.dataset.attributes;

	if (!raw) {
		return;
	}

	let attributes;

	try {
		attributes = JSON.parse(raw);
	} catch (err) {
		console.error('Awesome FAQ: could not read block attributes.', err, blockEl);

		return;
	}

	blockEl.dataset.afaqRendered = '1';

	renderFaqSchema(attributes);

	createRoot(blockEl).render(
		<>
			<Style attributes={attributes} id={blockEl.id} />
			<div className='faq-main-wrapper'>
				<ThemeSwitch attributes={attributes} setAttributes={() => { }} />
			</div>
		</>
	);

	blockEl.removeAttribute('data-attributes');
};

const init = () => {
	document.querySelectorAll('.wp-block-faa-faq-and-answers').forEach(renderBlock);
};

/*
 * `readyState` rather than DOMContentLoaded alone, so the block still renders
 * when a caching or optimisation plugin defers this script past that event.
 */
if ('loading' === document.readyState) {
	document.addEventListener('DOMContentLoaded', init);
} else {
	init();
}
