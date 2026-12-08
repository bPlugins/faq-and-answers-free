/**
 * The Pro card on the Welcome page: what Awesome FAQ Pro adds, and a link to
 * the Pricing page.
 *
 * The plugin's own copy of bpl-tools/Admin/Welcome/ProAds, with plain wording
 * ("Get more with …", not "Unlock …"; WordPress.org guideline 9). Styles come
 * from the shared component.
 */
import { __, sprintf } from '@wordpress/i18n';

import Button from '../../../../../bpl-tools/Components/Button/Button';
import { checkIcon } from '../../../../../bpl-tools/Admin/utils/icons';

import '../../../../../bpl-tools/Admin/Welcome/ProAds/style.scss';

/**
 * ProAds — upgrade prompt shown to free users on the Welcome page.
 *
 * @param {object}		props
 * @param {string}		props.name
 * @param {object}		props.media			- {proThumbnail}
 * @param {string[]}	props.proFeatures
 */
const ProAds = (props) => {
	const { name, media, proFeatures } = props;
	const { proThumbnail } = media || {};

	return <div className='bPlDashboardWelcomeProAds bPlDashboardCard'>
		<div className='content'>
			<h3>{sprintf(
				/* translators: %s: Plugin name. */
				__('Get more with %s Pro', 'faq-and-answers'),
				name
			)}</h3>

			{proFeatures?.length > 0 && <ul>
				{proFeatures.map((f, i) => <li key={i}>
					<span>{checkIcon}</span>
					{f}
				</li>)}
			</ul>}

			<Button href='#pricing'>{__('View Pricing Plan', 'faq-and-answers')}</Button>
		</div>

		{proThumbnail && <figure>
			<img src={proThumbnail} alt={sprintf(
				/* translators: %s: Plugin name. */
				__('%s Pro features', 'faq-and-answers'),
				name
			)} />
		</figure>}
	</div>;
};
export default ProAds;