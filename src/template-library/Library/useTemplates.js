import { useState, useEffect } from 'react';

/**
 * Templates for the current tab, category, page and search.
 *
 * The same requests and values as the shared bpl-tools hook, but only the
 * newest request counts. When the category, page or search changes while an
 * answer is still on its way, that answer is ignored: arriving late, it would
 * replace the right templates with those of the previous category.
 *
 * Nothing is requested until `enabled` is true (the modal is open).
 *
 * @returns {{ templates: object[], totalCount: number, isLoading: boolean }}
 */
const useTemplates = (nonce, type, category, pageNumber, search, ajaxAction, perPage, enabled) => {
	const [templates, setTemplates] = useState([]);
	const [totalCount, setTotalCount] = useState(0);
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		if (!enabled || !nonce || !type) {
			setIsLoading(false);
			return undefined;
		}

		let isCurrent = true;
		setIsLoading(true);

		wp.ajax
			// The search words go out separated by commas, as the PHP expects them.
			.post(ajaxAction, { _wpnonce: nonce, type, category, pageNumber, search: search.split(' ').join(','), perPage })
			.done((res) => {
				if (!isCurrent) return;

				setIsLoading(false);
				setTemplates(res?.patterns || []);
				setTotalCount(parseInt(res?.count) || 0);
			})
			.fail(() => {
				if (isCurrent) setIsLoading(false);
			});

		return () => { isCurrent = false; };
	}, [enabled, nonce, type, category, pageNumber, search, ajaxAction, perPage]);

	return { templates, totalCount, isLoading };
};

export default useTemplates;
