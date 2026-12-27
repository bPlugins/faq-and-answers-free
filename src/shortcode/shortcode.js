import { __ } from '@wordpress/i18n';

import './shortcode.scss';

/**
 * "Copy To Clipboard" for the Shortcode column on the Awesome FAQ list.
 *
 * Bound here rather than through an onclick attribute in the PHP markup
 * (includes/class_faaAdmin.php), so the list prints no inline JavaScript.
 * One listener on the document covers every row, including rows WordPress
 * adds after load (Quick Edit redraws the row it saved).
 */
const copyText = async (input) => {
	if (window.navigator.clipboard && window.isSecureContext) {
		await window.navigator.clipboard.writeText(input.value);
		return;
	}

	// Sites served over plain http have no Clipboard API.
	input.select();
	input.setSelectionRange(0, input.value.length);
	document.execCommand('copy');
};

document.addEventListener('click', async (event) => {
	const input = event.target.closest('.afaq-admin-shortcode input');

	if (!input) {
		return;
	}

	const tooltip = input.parentElement.querySelector('.afaqTooltip');

	try {
		await copyText(input);
	} catch (e) {
		// Leave the text selected so it can still be copied by hand.
		input.select();
		return;
	}

	if (tooltip) {
		tooltip.textContent = __('Copied Successfully!', 'faq-and-answers');

		setTimeout(() => {
			tooltip.textContent = __('Copy To Clipboard', 'faq-and-answers');
		}, 1500);
	}
});
