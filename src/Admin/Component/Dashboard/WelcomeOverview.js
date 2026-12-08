/**
 * The hero card of the Welcome page: status, plan, welcome text, banner,
 * feature chips and the main buttons.
 *
 * The plugin's own copy of bpl-tools/Admin/Welcome/Overview, without the
 * premium-plan branches: this is the free plugin, so it always shows the free
 * plan badge and the "Upgrade to Pro" link to the Pricing page. The plugin has
 * no walkthrough video, so the shared component's video player is left out:
 * nothing is embedded on this page. Styles come from the shared component.
 */
import { __, sprintf } from '@wordpress/i18n';
import { createInterpolateElement } from '@wordpress/element';
import { withSelect } from '@wordpress/data';

import Button from '../../../../../bpl-tools/Components/Button/Button';
import { crownIcon, plusIcon, gridIcon, arrowRightIcon, questionIcon } from '../../../../../bpl-tools/Admin/utils/icons';

import '../../../../../bpl-tools/Admin/Welcome/Overview/style.scss';

const Overview = (props) => {
	const { name, version, description, media, pages, startButton, currentUser, keywords, keywordsLabel } = props;
	const { thumbnail } = media || {};

	const firstName = currentUser?.name ? currentUser.name.split(/\s+/)[0] : '';

	return <div className='bPlDashboardWelcomeOverview bPlDashboardCard'>
		<div className='statusRow'>
			<span className='activeStatus'>
				<span className='statusDot' aria-hidden='true' />
				{__('Plugin active', 'faq-and-answers')}
			</span>

			<span className='planBadge isFree'>
				{__('Free Plan', 'faq-and-answers')}
			</span>

			{version && <span className='versionBadge'>v{version}</span>}
		</div>

		{name && <h2>{sprintf(
			/* translators: %s: Plugin name. */
			__('Welcome to %s', 'faq-and-answers'),
			name
		)}</h2>}

		{description && <p className='tagline'>
			{firstName ? <>{createInterpolateElement(
				sprintf(
					/* translators: %s: Current user's first name. */
					__('Hi <strong>%s</strong>,', 'faq-and-answers'),
					firstName
				),
				{ strong: <strong /> }
			)} {description}</> : description}
		</p>}

		{thumbnail && <div className='banner'>
			<img src={thumbnail} alt={name} />
		</div>}

		{keywords?.length > 0 && <div className='keywords'>
			<span className='keywordsLabel'>{keywordsLabel}</span>
			{keywords.map(f => <span key={f} className='formatChip'>{f}</span>)}
		</div>}

		<div className='actionButtons'>
			{startButton?.url && startButton?.label && <Button
				className='primaryBtn'
				href={startButton.url}
				target='_blank'
				rel='noopener noreferrer'
			>
				{plusIcon}
				{startButton.label}
			</Button>}

			{pages?.docs && <Button
				className='secondaryBtn'
				href={pages.docs}
				target='_blank'
				rel='noopener noreferrer'
			>
				{questionIcon}
				{__('Read Documentation', 'faq-and-answers')}
			</Button>}

			{pages?.landing && <Button
				className='secondaryBtn'
				href={pages.landing}
				target='_blank'
				rel='noopener noreferrer'
			>
				{gridIcon}
				{__('View Demos', 'faq-and-answers')}
			</Button>}

			<a className='ghostBtn' href='#pricing'>
				{crownIcon}
				{__('Upgrade to Pro', 'faq-and-answers')}
				{arrowRightIcon}
			</a>
		</div>
	</div>;
};
export default withSelect((select, ownProps) => {
	if (ownProps?.currentUser) {
		return { currentUser: ownProps.currentUser };
	}
	return {
		currentUser: select('core')?.getCurrentUser?.()
	};
})(Overview);