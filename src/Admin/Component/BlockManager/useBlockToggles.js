import { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';

/**
 * State shared by the Blocks page and the Blocks card: which blocks are
 * switched off, whether a save is running, and the toast to show.
 *
 * Saves go through `onChange` with the full list of switched-off block names,
 * the same list the plugin has always stored, so existing settings carry over.
 *
 * @param {string[]} disabledBlocks Names of switched-off blocks, from the server.
 * @param {string}   status         '', 'loading', 'success' or 'error'.
 * @param {Function} onChange       Saves the new list of switched-off names.
 */
const useBlockToggles = (disabledBlocks, status, onChange) => {
	const [isSaving, setIsSaving] = useState(false);
	const [disableBlockName, setDisableBlockName] = useState(disabledBlocks || []);
	const [toast, setToast] = useState(null);

	useEffect(() => {
		if (disabledBlocks) {
			setDisableBlockName(disabledBlocks);
		}
	}, [JSON.stringify(disabledBlocks)]);

	useEffect(() => {
		let timer;

		if ('loading' === status) {
			setToast({ message: __('Loading...', 'faq-and-answers'), type: 'loading' });
			setIsSaving(true);
		} else if ('success' === status) {
			setToast({ message: __('Saved successfully!', 'faq-and-answers'), type: 'success' });
			setIsSaving(false);
			timer = setTimeout(() => setToast(null), 3000);
		} else if ('error' === status) {
			setToast({ message: __('Failed to save', 'faq-and-answers'), type: 'error' });
			setIsSaving(false);
			timer = setTimeout(() => setToast(null), 3000);
		}

		return () => clearTimeout(timer);
	}, [status]);

	const save = (names) => {
		setDisableBlockName(names);
		onChange?.(names);
		setToast({ message: __('Saving changes...', 'faq-and-answers'), type: 'loading' });
		setIsSaving(true);
	};

	const handleCheckboxChange = (blockName, isChecked) => save(isChecked ?
		disableBlockName.filter((name) => name !== blockName) :
		[...disableBlockName, blockName]);

	return { isSaving, disableBlockName, toast, save, handleCheckboxChange };
};

export default useBlockToggles;
