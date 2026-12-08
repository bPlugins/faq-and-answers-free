import { __ } from '@wordpress/i18n';
import { Link } from 'react-router-dom';

import { demoIcon } from '../../../../bpl-tools/utils/icons';
import { proBlocks } from '../utils/blocks';

/**
 * The blocks of Awesome FAQ Pro, listed for information.
 *
 * Awesome FAQ Pro is a separate plugin; none of these blocks is in this one.
 * So the list has no on/off switch, no lock and no "Pro" badge, nothing that
 * would read as a locked feature of this plugin: each block shows its name,
 * its icon and a link to its live demo, and the section ends with one link to
 * the Pricing page.
 *
 * The cards reuse the dashboard's own block card classes (.dashboardBlocks,
 * .block), so the section looks like the list above it.
 */
const ProBlocks = () => (
	<section className='bPlDashboardBlocks afaqProBlocks' aria-labelledby='afaqProBlocksTitle'>
		<div className='afaqProBlocksHead'>
			<h2 id='afaqProBlocksTitle'>{__('Blocks in Awesome FAQ Pro', 'faq-and-answers')}</h2>

			<p>{__('Awesome FAQ Pro is a separate plugin. These blocks come with it and are not part of this plugin.', 'faq-and-answers')}</p>
		</div>

		<div className='dashboardBlocks'>
			{proBlocks.map(({ name, title, icon, demo }) => (
				<div key={name} className='block'>
					<div className='icon'>{icon}</div>

					<div className='name'>
						<p className='blockTitle'>{title}</p>
					</div>

					{demo && <a className='actionBtn' href={demo} target='_blank' rel='noopener noreferrer' aria-label={`${title}: ${__('live demo (opens in a new tab)', 'faq-and-answers')}`}>
						{demoIcon}
					</a>}
				</div>
			))}
		</div>

		<p className='afaqProBlocksFoot'>
			<Link to='/pricing'>{__('See Pricing', 'faq-and-answers')}</Link>
		</p>
	</section>
);

export default ProBlocks;
