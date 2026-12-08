import '../../../../bpl-tools/Admin/Welcome/style.scss';

import GettingStarted from './Dashboard/GettingStarted';
import Changelog from '../../../../bpl-tools/Admin/Welcome/Changelog';
import ProAds from './Dashboard/ProAds';
import Info from '../../../../bpl-tools/Admin/Welcome/Info';

import Overview from './Dashboard/WelcomeOverview';

/**
 * The dashboard's Welcome page.
 *
 * Same layout as bpl-tools/Admin/Welcome, which composes Overview,
 * GettingStarted, Changelog, ProAds and Info. That one switches between a free
 * and a premium layout with a premium-plan prop; this is the free plugin, so the
 * layout is always the free one and there is no premium branch. The parts are
 * the shared ones, except the hero card (./Dashboard/WelcomeOverview.js) and
 * the getting-started guide (./Dashboard/GettingStarted.js), which leave out
 * the unused video player; the hero card also
 * had its own premium branches.
 *
 * Spread both `dashboardInfo` and `welcomeInfo(adminUrl)` as props.
 */
const Welcome = (props) => {
	const { gettingStarted, pages, changelogsLimit, changelogsReadMoreLabel } = props;
	const hasTabs = gettingStarted?.tabs?.length > 0;

	return <div className='bPlDashboardWelcome'>
		<div className={`heroRow ${hasTabs ? '' : 'singleCol'}`}>
			<Overview {...props} />

			{hasTabs && <GettingStarted {...gettingStarted} pages={pages} />}
		</div>

		<div className='contentRow'>
			<Changelog {...props} limit={changelogsLimit} loadMoreLabel={changelogsReadMoreLabel} />

			<ProAds {...props} />
		</div>

		<Info {...props} />
	</div>;
};

export default Welcome;
