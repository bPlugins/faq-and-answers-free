import { __ } from '@wordpress/i18n';

import './style.scss';

import Block from './Block';
import Toast from './Toast';
import useBlockToggles from './useBlockToggles';

/**
 * A short Blocks card (up to nine blocks, no links) with a "View All" link to
 * the Blocks page. Same props and same saved setting as BlockManager.
 */
const BlocksCard = ({ disabledBlocks, onChange, allBlocks = [], status, cardTitle = __('Blocks', 'faq-and-answers'), seeAllLink = '#blocks' }) => {
	const publishedBlocks = allBlocks.filter((b) => 'published' === b.status || !b.status);

	const { isSaving, disableBlockName, toast, handleCheckboxChange } = useBlockToggles(disabledBlocks, status, onChange);

	if (!publishedBlocks.length) {
		return null;
	}

	return <div className='bPlDashboardBlocksCard bPlDashboardCard'>
		{toast && <Toast message={toast.message} type={toast.type} />}

		<div className='blocksCardHeader'>
			<h3>{cardTitle}</h3>

			<a href={seeAllLink}>{__('View All', 'faq-and-answers')}</a>
		</div>

		<div className='dashboardBlocks'>
			{publishedBlocks.slice(0, 9).map((block) => <Block
				key={block.name}
				block={block}
				disableBlockName={disableBlockName}
				handleCheckboxChange={handleCheckboxChange}
				isSaving={isSaving}
				isLinks={false}
			/>)}
		</div>
	</div>;
};

export default BlocksCard;
