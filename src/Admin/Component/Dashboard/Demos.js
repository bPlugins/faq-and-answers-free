/**
 * Demos page: the plugin's live demos with search and category filters.
 *
 * The plugin's own copy of bpl-tools/Admin/Demos, without the premium-plan prop
 * (it never changed anything here, and the free plugin has no premium state).
 * Styles come from the shared component.
 *
 * Demos marked `pro: true` in demoInfo show the separate Awesome FAQ Pro plugin.
 * They are listed after this plugin's own demos, under a heading that says so
 * in plain words, and each name ends with "(Pro)" (no lock or badge), so no Pro demo
 * reads as part of this plugin (WordPress.org guidelines 5 and 9).
 */
import { __, _n, sprintf } from '@wordpress/i18n';
import { createInterpolateElement } from '@wordpress/element';
import { useMemo, useState } from 'react';

import { searchIcon, externalIcon } from '../../../../../bpl-tools/Admin/utils/icons';
import { sanitizeSVG } from '../../../../../bpl-tools/utils/common';

import '../../../../../bpl-tools/Admin/Demos/style.scss';

const CATEGORY_COLORS = [
	'#3b82f6', // blue
	'#10b981', // emerald
	'#8b5cf6', // violet
	'#f59e0b', // amber
	'#ec4899', // pink
	'#06b6d4', // cyan
	'#f43f5e', // rose
	'#14b8a6', // teal
];

const Demos = ({ name, demoInfo }) => {
	const { demos } = demoInfo;

	const [activeCategory, setActiveCategory] = useState('All');
	const [search, setSearch] = useState('');

	const categories = useMemo(() => [
		'All',
		...demos.filter(d => d.children?.length > 0 || (d.url && d.url !== '#')).map(d => d.title)
	], [demos]);

	const categoryAccents = useMemo(() => {
		const map = {};
		const activeCats = categories.filter(cat => cat !== 'All');
		activeCats.forEach((cat, index) => {
			map[cat] = CATEGORY_COLORS[index % CATEGORY_COLORS.length];
		});
		return map;
	}, [categories]);

	const allCards = useMemo(() => {
		const cards = [];
		demos.forEach(demo => {
			const accent = categoryAccents[demo.title];
			const processCard = (cardData) => ({
				...cardData,
				category: demo.title,
				categoryIcon: demo.icon,
				accent,
				pro: !!(cardData.pro || demo.pro),
				_searchTarget: `${cardData.title.toLowerCase()} ${demo.title.toLowerCase()}`
			});

			if (demo.children?.length) {
				demo.children.forEach(child => cards.push(processCard(child)));
			} else if (demo.url && demo.url !== '#') {
				cards.push(processCard(demo));
			}
		});
		return cards;
	}, [demos, categoryAccents]);

	const filtered = useMemo(() => {
		const q = search.trim().toLowerCase();
		return allCards.filter(card => {
			if (activeCategory !== 'All' && card.category !== activeCategory) return false;
			if (q && !card._searchTarget.includes(q)) return false;
			return true;
		});
	}, [allCards, activeCategory, search]);

	// One whole sentence per filter combination. The search term is user input,
	// so it goes in as an element rather than into the parsed string.
	const countText = (() => {
		const count = filtered.length;
		const inCategory = activeCategory !== 'All';
		const isSearching = !!search.trim();

		if (inCategory && isSearching) {
			return sprintf(
				/* translators: 1: Number of demos, 2: Demo category name. <search /> is replaced with the search term. */
				_n('<strong>%1$d</strong> demo in %2$s matching "<search />"', '<strong>%1$d</strong> demos in %2$s matching "<search />"', count, 'faq-and-answers'),
				count,
				activeCategory
			);
		}

		if (inCategory) {
			return sprintf(
				/* translators: 1: Number of demos, 2: Demo category name. */
				_n('<strong>%1$d</strong> demo in %2$s', '<strong>%1$d</strong> demos in %2$s', count, 'faq-and-answers'),
				count,
				activeCategory
			);
		}

		if (isSearching) {
			return sprintf(
				/* translators: %d: Number of demos. <search /> is replaced with the search term. */
				_n('<strong>%d</strong> demo matching "<search />"', '<strong>%d</strong> demos matching "<search />"', count, 'faq-and-answers'),
				count
			);
		}

		return sprintf(
			/* translators: %d: Number of demos. */
			_n('<strong>%d</strong> demo', '<strong>%d</strong> demos', count, 'faq-and-answers'),
			count
		);
	})();

	const freeCards = filtered.filter(card => !card.pro);
	const proCards = filtered.filter(card => card.pro);

	const renderGrid = (cards) => <div className='grid'>
		{cards.map((card, i) => <a
			key={`${card.title}-${i}`}
			className='card'
			style={card.accent ? { '--accent': card.accent } : undefined}
			href={card.url}
			target='_blank'
			rel='noopener noreferrer'
		>
			{card.categoryIcon && (
				<div className='cardIcon'>
					{'string' === typeof card.categoryIcon
						? <span dangerouslySetInnerHTML={{ __html: sanitizeSVG(card.categoryIcon) }} />
						: card.categoryIcon}
				</div>
			)}
			<span className='cardCat'>{card.category}</span>
			<h3 className='cardTitle'>{card.pro ? sprintf(
				/* translators: %s: Name of a demo of the separate Awesome FAQ Pro plugin. */
				__('%s (Pro)', 'faq-and-answers'),
				card.title
			) : card.title}</h3>
			<span className='cardAction'>
				{__('Open demo', 'faq-and-answers')}
				{externalIcon}
			</span>
		</a>)}
	</div>;

	return <div className='bPlDashboardDemos'>
		<header className='hero'>
			<span className='eyebrow'>{__('Live Demos', 'faq-and-answers')}</span>
			<h1>{sprintf(
				/* translators: %s: Plugin name. */
				__('See the %s in action', 'faq-and-answers'),
				name
			)}</h1>
			<p>{__('Browse ready-made demos - click any card to open the live demo in a new tab.', 'faq-and-answers')}</p>
		</header>

		<div className='toolbar'>
			<div className='search'>
				{searchIcon}
				<input
					type='text'
					value={search}
					placeholder={__('Search demos…', 'faq-and-answers')}
					onChange={e => setSearch(e.target.value)}
				/>
				{search && <button className='searchClear' onClick={() => setSearch('')} aria-label={__('Clear search', 'faq-and-answers')}>×</button>}
			</div>

			<div className='chips' role='tablist'>
				{categories.map(cat => <button
					key={cat}
					type='button'
					role='tab'
					aria-selected={activeCategory === cat}
					className={`chip ${activeCategory === cat ? 'isActive' : ''}`}
					style={cat !== 'All' ? { '--accent': categoryAccents[cat] } : undefined}
					onClick={() => setActiveCategory(cat)}
				>
					<span className='chipDot' />
					{'All' === cat ? __('All', 'faq-and-answers') : cat}
				</button>)}
			</div>
		</div>

		<p className='count'>
			{createInterpolateElement(countText, { strong: <strong />, search: <>{search}</> })}
		</p>

		{filtered.length === 0
			? <div className='empty'>
				{searchIcon}
				<h3>{__('No demos found', 'faq-and-answers')}</h3>
				<p>{__('Try a different search or category.', 'faq-and-answers')}</p>
			</div>
			: <>
				{freeCards.length > 0 && renderGrid(freeCards)}

				{proCards.length > 0 && <section className='afaqDemosPro'>
					<h2>{__('Demos of Awesome FAQ Pro', 'faq-and-answers')}</h2>
					<p>{__('These demos show themes and blocks of Awesome FAQ Pro, a separate plugin. They are not included in this plugin.', 'faq-and-answers')}</p>
					{renderGrid(proCards)}
				</section>}
			</>
		}
	</div>;
};
export default Demos;