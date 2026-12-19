import { useState } from 'react';
import { __ } from '@wordpress/i18n';

import './style.scss';

import Button from '../../../../../bpl-tools/Components/Button/Button';
import { closeIcon, searchIcon } from '../../../../../bpl-tools/utils/icons';

import Block from './Block';
import Toast from './Toast';
import useBlockToggles from './useBlockToggles';

/**
 * The Blocks page: this plugin's blocks, each with an on/off switch, plus
 * search and "Activate All" / "Deactivate All".
 *
 * The plugin's own copy of the dashboard block manager. It looks the same and
 * stores the same setting, but every block in it belongs to this plugin, so it
 * has no premium state, no lock and no upgrade link.
 *
 * @param {object}   props
 * @param {string[]} props.disabledBlocks Names of switched-off blocks.
 * @param {Function} props.onChange       Saves the new list of switched-off names.
 * @param {object[]} props.allBlocks      Block definitions (src/Admin/utils/blocks.js).
 * @param {string}   props.status         Save status.
 * @param {string}   [props.pageTitle]    Heading.
 */
const BlockManager = ({ disabledBlocks, onChange, allBlocks = [], status, pageTitle = __('All Blocks', 'faq-and-answers') }) => {
	const publishedBlocks = allBlocks.filter((b) => 'published' === b.status || !b.status);

	const { isSaving, disableBlockName, toast, save, handleCheckboxChange } = useBlockToggles(disabledBlocks, status, onChange);
	const [searchTerm, setSearchTerm] = useState('');

	// Required blocks are never switched off.
	const switchableBlocks = publishedBlocks.filter((b) => !b.required);

	const handleActivateAll = () => save([]);

	const handleDeactivateAll = () => save(switchableBlocks.map((b) => b.name));

	const term = searchTerm.toLowerCase();
	const filteredBlocks = publishedBlocks.filter((b) => b.title?.toLowerCase().includes(term));

	return <div className='bPlDashboardBlocks'>
		{toast && <Toast message={toast.message} type={toast.type} />}

		<div className='blocksTop'>
			<h2>{pageTitle}</h2>

			<div className='blocksSearch'>
				{searchIcon}

				<input type='text' placeholder={__('Search...', 'faq-and-answers')} aria-label={__('Search blocks', 'faq-and-answers')} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className='search-input' />

				{searchTerm && <span role='button' tabIndex={0} aria-label={__('Clear search', 'faq-and-answers')} onClick={() => setSearchTerm('')} onKeyDown={(e) => ('Enter' === e.key || ' ' === e.key) && setSearchTerm('')}>{closeIcon}</span>}
			</div>

			{/* Only when a block can be switched: with only required blocks the buttons would change nothing. */}
			{switchableBlocks.length > 0 && <>
				<Button className='bBlocksDashboardBtn actionBtn activeAllBtn' onClick={handleActivateAll} disabled={isSaving}>
					{__('Activate All', 'faq-and-answers')}
				</Button>

				<Button className='bBlocksDashboardBtn actionBtn deActiveAllBtn' onClick={handleDeactivateAll} disabled={isSaving}>
					{__('Deactivate All', 'faq-and-answers')}
				</Button>
			</>}
		</div>

		{!filteredBlocks.length ?
			<h3 className='noBlocksFound'>{__('No blocks found matching your search...', 'faq-and-answers')}</h3> :
			<div className='blocksContent'>
				<div className='dashboardBlocks'>
					{filteredBlocks.map((block) => <Block
						key={block.name}
						block={block}
						disableBlockName={disableBlockName}
						handleCheckboxChange={handleCheckboxChange}
						isSaving={isSaving}
					/>)}
				</div>
			</div>}
	</div>;
};

export default BlockManager;
