import { __ } from '@wordpress/i18n';

import '../../../../bpl-tools/Admin/Welcome/style.scss';

import Overview from '../../../../bpl-tools/Admin/Welcome/Overview/Base';
import GettingStarted from '../../../../bpl-tools/Admin/Welcome/GettingStarted';
import Changelog from '../../../../bpl-tools/Admin/Welcome/Changelog';
import Info from '../../../../bpl-tools/Admin/Welcome/Info';
import { arrowRightIcon } from '../../../../bpl-tools/Admin/utils/icons';

/**
 * The dashboard's Welcome page: the shared bpl-tools parts in the layout of
 * bpl-tools/Admin/Welcome/Free, which has no Pro feature list.
 *
 * Composed here instead of importing Welcome/Free only for the "Upgrade to Pro"
 * link: Free puts a crown on it, this plugin uses a plain arrow.
 *
 * Spread both `dashboardInfo` and `welcomeInfo(adminUrl)` as props.
 */
const Welcome = (props) => {
	const { gettingStarted, pages, changelogsLimit, changelogsReadMoreLabel } = props;
	const hasTabs = gettingStarted?.tabs?.length > 0;

	return <div className='bPlDashboardWelcome'>
		<div className={`heroRow ${hasTabs ? '' : 'singleCol'}`}>
			<Overview
				{...props}
				planBadge={<span className='planBadge isFree'>{__('Free Plan', 'faq-and-answers')}</span>}
				upgradeLink={<a className='ghostBtn' href='#pricing'>
					{__('Upgrade to Pro', 'faq-and-answers')}
					{arrowRightIcon}
				</a>}
			/>

			{hasTabs && <GettingStarted {...gettingStarted} pages={pages} />}
		</div>

		<div className='contentRow'>
			<Changelog {...props} limit={changelogsLimit} loadMoreLabel={changelogsReadMoreLabel} />

			<Info {...props} />
		</div>
	</div>;
};

export default Welcome;
