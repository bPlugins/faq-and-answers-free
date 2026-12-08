import { useEffect, useRef, useState } from 'react';

import useWPAjax from '../../../../bpl-tools/hooks/useWPAjax';

/**
 * Reads and writes the list of disabled blocks through the
 * `afaq_get_blocks` ajax endpoint (see includes/class_faaAjax.php).
 *
 * The list is read once when the dashboard opens. A save reports "success"
 * or "error" only after the server has answered.
 */
const useBlocksSettings = (action, nonce) => {
	const [internalStatus, setInternalStatus] = useState('');
	const saving = useRef(false);

	// Not fetched on mount by useWPAjax: the effect below does it once, when
	// the action and nonce are known.
	const { data, saveData, refetch, isLoading, isError } = useWPAjax(action, { _wpnonce: nonce }, false) || {};

	useEffect(() => {
		if (nonce && action) {
			refetch();
		}
	}, [nonce, action]);

	useEffect(() => {
		if (!saving.current || isLoading) {
			return;
		}

		saving.current = false;
		setInternalStatus(isError ? 'error' : 'success');
	}, [isLoading, isError]);

	const saveToBackend = (updatedBlocksName) => {
		saving.current = true;
		setInternalStatus('loading');

		saveData({
			_wpnonce: nonce,
			data: JSON.stringify(updatedBlocksName)
		});
	};

	return {
		data: Array.isArray(data) ? data : [],
		internalStatus,
		saveToBackend,
		isLoading
	};
};

export default useBlocksSettings;
