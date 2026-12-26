import { useEffect, useMemo, useRef } from 'react';
import { __ } from '@wordpress/i18n';
import { Spinner } from '@wordpress/components';

import SafeHTML from '../../../../bpl-tools/Components/SafeHTML/SafeHTML';
import { debounce } from '../../../../bpl-tools/utils/functions';
import { searchIcon } from '../../../../bpl-tools/utils/icons';

/**
 * The library's sidebar: search and the category list with counts.
 *
 * There is no plan filter: every template listed can be imported.
 */
const Sidebar = ({
	main,
	mainLoading,
	setTemplates,
	type,
	category,
	setCategory,
	counts,
	setPageNumber,
	search,
	setSearch,
	sidebarOpen
}) => {
	const inputRef = useRef(null);

	// The search the list shows now, for the debounced function below.
	const searchRef = useRef(search);
	useEffect(() => { searchRef.current = search; }, [search]);

	const handleSearch = useMemo(() => debounce((sq) => {
		if (sq === searchRef.current) return; // Same search: do not clear the list without a refetch.

		setSearch(sq);
		setPageNumber(1);
		setTemplates([]);
	}, 600), []);

	const handleInputChange = (e) => handleSearch(e.target.value);

	const { 'patterns-category': patternsCats = [], 'pages-category': pagesCats = [] } = main || {};
	const cats = ('pages' === type ? pagesCats : patternsCats) || [];

	const totalAll = counts ? counts.all : cats.reduce((sum, cat) => sum + (cat.count ?? 0), 0);

	const catCount = (name) => (counts ? counts.categories?.[name]?.total : cats.find((c) => c.name === name)?.count);

	const categories = [{ label: __('All', 'faq-and-answers'), name: 'all' }, ...cats];

	const pickCategory = (name) => {
		if (name === category) return; // Already active: do not clear the list without a refetch.

		setCategory(name);
		setPageNumber(1);
		setTemplates([]);
	};

	const renderCount = (count) => (Number.isFinite(count) && count > 0 ? <span className='catCount'>{count}</span> : null);

	return <aside className={`modalBodySidebar ${sidebarOpen ? 'isOpen' : ''}`}>
		<div className='sidebarSearch'>
			<div onClick={() => inputRef.current?.focus()} className='searchIconWrapper'>{searchIcon}</div>

			<input ref={inputRef} type='text' placeholder={__('Search templates…', 'faq-and-answers')} aria-label={__('Search templates', 'faq-and-answers')} onChange={handleInputChange} />
		</div>

		<div className='sidebarHeading'>{__('Categories', 'faq-and-answers')}</div>

		<div className='sidebarCategories'>
			{mainLoading ? <div className='bPlPlaceCenter'>
				<Spinner className='bPlSpinner' />
			</div> :
				categories.map(({ name, label }) => {
					const count = renderCount('all' === name ? totalAll : catCount(name));

					return count && <button
						key={name}
						className={name === category ? 'active' : ''}
						onClick={() => pickCategory(name)}
					>
						{/* Rendered as React elements, never as raw HTML. */}
						<SafeHTML className='catLabel' html={label} />
						{count}
					</button>;
				})}
		</div>
	</aside>;
};

export default Sidebar;
