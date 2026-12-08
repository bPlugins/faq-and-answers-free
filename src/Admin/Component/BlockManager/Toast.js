import { Spinner } from '@wordpress/components';

/**
 * Save status message shown at the bottom right of the Blocks page.
 *
 * @param {object} props
 * @param {string} props.message Text to show.
 * @param {string} props.type    'loading' | 'success' | 'error'.
 */
const Toast = ({ message, type }) => <div className={`bPlDashboardBlocksToast ${type}`} role='status' aria-live='polite'>
	{'loading' === type && <Spinner />}
	{'success' === type && <span className='checkmark' aria-hidden='true'>✓</span>}
	{'error' === type && <span className='error-icon' aria-hidden='true'>✕</span>}
	<span className='message'>{message}</span>
</div>;

export default Toast;
