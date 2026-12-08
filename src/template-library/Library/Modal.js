import { useEffect, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Spinner, TabPanel } from '@wordpress/components';

import Consent from '../../../../bpl-tools/TemplateLibrary/Components/Consent';
import { closeIcon, filterIcon } from '../../../../bpl-tools/utils/icons';

import Sidebar from './Sidebar';
import Templates from './Templates';

/**
 * The library's modal: header with the type tabs, then either the Consent
 * screen (not connected yet) or the sidebar and the template gallery.
 *
 * Same markup and classes as the shared modal, so it looks the same.
 */
const Modal = (props) => {
	const {
		granted = true,
		logo,
		show,
		setShow,
		setTemplates,
		totalCount,
		templatesLoading,
		types = ['patterns', 'pages'],
		type,
		setType,
		category,
		setCategory,
		pageNumber,
		setPageNumber,
		modalTitle,
		perPage = 9,
		counts
	} = props;

	// Mobile: the sidebar collapses into an overlay behind a toggle bar.
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const closeSidebar = () => setSidebarOpen(false);

	const contentRef = useRef();

	// How many templates match the active category, to decide on Load More.
	const filteredTotal = () => {
		if (!counts) return totalCount;

		if ('all' !== category) {
			return counts.categories?.[category]?.total ?? totalCount;
		}

		return counts.all ?? totalCount;
	};

	const typeTitles = { patterns: __('Patterns', 'faq-and-answers'), pages: __('Pages', 'faq-and-answers') };

	// The Favorites tab always sits beside the configured types.
	const tabs = [
		...types.map((tabName) => ({
			name: tabName,
			title: typeTitles[tabName] || (tabName || '').charAt(0).toUpperCase() + (tabName || '').slice(1)
		})),
		{ name: 'favorites', title: __('Favorites', 'faq-and-answers') }
	];

	useEffect(() => {
		if (!show) {
			setSidebarOpen(false);
			return undefined;
		}

		const onMouseDown = (e) => {
			if (!contentRef.current?.contains(e.target)) {
				setShow(false);
			}
		};
		const onKeyDown = (e) => {
			if ('Escape' === e.key) setShow(false);
		};

		document.addEventListener('mousedown', onMouseDown);
		document.addEventListener('keydown', onKeyDown);
		return () => {
			document.removeEventListener('mousedown', onMouseDown);
			document.removeEventListener('keydown', onKeyDown);
		};
	}, [show, setShow]);

	return <div className='bPlTemplatesModal' style={{ visibility: show ? 'visible' : 'hidden' }}>
		<div ref={contentRef} role='dialog' aria-modal='true' aria-label={modalTitle} style={{ marginTop: show ? '0' : '50px', transition: 'margin 0.5s ease-out' }} className='modalContainer'>
			<header className='modalHeader'>
				<div className='modalHeaderBrand'>
					{logo} {modalTitle}
				</div>

				{granted && tabs.length > 1 && <div className='modalHeaderTypes'>
					<TabPanel
						className='tabPanel autoTab'
						activeClass='activeTab'
						initialTabName={types[0] || 'patterns'}
						tabs={tabs}
						onSelect={(tabName) => {
							setType(tabName);
							setCategory('all');
							setPageNumber(1);
							setTemplates([]);
							closeSidebar();
						}}
					>{() => <></>}</TabPanel>
				</div>}

				<div onClick={() => setShow(false)} onKeyDown={(e) => ('Enter' === e.key || ' ' === e.key) && setShow(false)} className='modalHeaderClose' role='button' aria-label={__('Close', 'faq-and-answers')} tabIndex={0}>
					{closeIcon}
				</div>
			</header>

			{show && !granted && <div className='modalBody'>
				<Consent {...props} />
			</div>}

			{show && granted && <div className='modalBody'>
				<button
					className='sidebarToggle'
					onClick={() => setSidebarOpen((prev) => !prev)}
					aria-expanded={sidebarOpen}
				>
					{filterIcon}
					{__('Filters & Categories', 'faq-and-answers')}
				</button>

				<Sidebar {...props} {...{ sidebarOpen }} />

				{sidebarOpen && <div className='sidebarBackdrop' onClick={closeSidebar} />}

				<Templates {...props} {...{ setShow }}>
					{'favorites' !== type && (templatesLoading || (perPage * pageNumber) < filteredTotal()) ?
						<div className='modalBodyBottom'>
							{templatesLoading ?
								<Spinner className='bPlSpinner' /> :
								<button className='templatesLoadMore' onClick={() => setPageNumber((prev) => prev + 1)}>
									{__('Load More', 'faq-and-answers')}
								</button>}
						</div> :
						null}
				</Templates>
			</div>}
		</div>
	</div>;
};

export default Modal;
