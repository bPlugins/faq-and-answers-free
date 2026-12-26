/**
 * What makes a question usable without a mouse: it can be reached with Tab,
 * opened with Enter or Space, and a screen reader says it is a button and
 * whether it is open.
 *
 * Front end only. In the editor the block itself keeps the keyboard focus, so
 * Backspace, copy and paste still act on the selected block.
 *
 * @param {boolean}  isFront True on the site, not set in the editor.
 * @param {boolean}  isOpen  Whether the answer is open.
 * @param {Function} toggle  Opens or closes the answer.
 * @return {Object} Props for the question element.
 */
export const questionProps = (isFront, isOpen, toggle) => {
	if (!isFront) {
		return {};
	}

	return {
		role: 'button',
		tabIndex: 0,
		'aria-expanded': isOpen,
		onKeyDown: (e) => {
			if ('Enter' !== e.key && ' ' !== e.key) {
				return;
			}

			// Space would scroll the page.
			e.preventDefault();

			if (!e.repeat) {
				toggle();
			}
		},
	};
};
