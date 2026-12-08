import { useState, useEffect, useMemo } from 'react';
import { __ } from '@wordpress/i18n';

import '../../../../bpl-tools/TemplateLibrary/style.scss';
import Portal from '../../../../bpl-tools/TemplateLibrary/Components/Portal';
import useTemplatesMain from '../../../../bpl-tools/TemplateLibrary/hooks/useTemplatesMain';
import useTemplates from '../../../../bpl-tools/TemplateLibrary/hooks/useTemplates';
import useAccessCounts from '../../../../bpl-tools/TemplateLibrary/hooks/useAccessCounts';
import useFavorites from '../../../../bpl-tools/TemplateLibrary/hooks/useFavorites';
import useFavoriteTemplates from '../../../../bpl-tools/TemplateLibrary/hooks/useFavoriteTemplates';

import Modal from './Modal';

/**
 * Awesome FAQ's Template Library: the toolbar button and its modal.
 *
 * Built on the shared bpl-tools Template Library: its styles, its Consent
 * screen, its Portal and its data hooks are used as they are. The parts that
 * decide what is shown (this file, Modal, Sidebar, Templates) are the plugin's
 * own, because the shared ones also serve the premium plugin and carry a
 * Free/Pro filter and a "Get Pro" button. Here every template can be imported
 * (the PHP drops the server's premium templates before answering), so there is
 * no plan filter, no badge and no upgrade link: just categories, search,
 * favorites and Import.
 *
 * Same AJAX actions, same favorites option and same consent flow as before,
 * so nothing a site has saved changes.
 *
 * @param {object}    props
 * @param {string}    props.prefix              Drives the favorites action ({prefix}_template_favorites).
 * @param {ReactNode} props.logo
 * @param {string}    props.buttonLabel
 * @param {string}    props.modalTitle
 * @param {string}    props.nonce
 * @param {object}    props.consent             { granted, canGrant, ajaxAction, host, termsUrl, privacyUrl }
 * @param {string}    props.ajaxActionMain
 * @param {string}    props.ajaxActionTemplates
 * @param {string}    props.ajaxActionImport
 * @param {string}    props.ajaxActionCounts
 * @param {string[]}  props.types               Tabs: 'patterns', 'pages'.
 * @param {number}    props.perPage
 */
const TemplateLibrary = ({
	prefix,
	logo,
	buttonLabel,
	modalTitle = __('Templates Library', 'faq-and-answers'),
	nonce,
	consent = null,
	ajaxActionMain,
	ajaxActionTemplates,
	ajaxActionImport,
	ajaxActionCounts,
	types = ['patterns', 'pages'],
	perPage = 9
}) => {
	const [show, setShow] = useState(false);
	const [type, setType] = useState(types[0] || 'patterns');
	const [category, setCategory] = useState('all');
	const [pageNumber, setPageNumber] = useState(1);
	const [search, setSearch] = useState('');
	const [templates, setTemplates] = useState([]);

	// Nothing is fetched until the site is connected to the template server.
	const [granted, setGranted] = useState(!consent || !!consent.granted);
	const [consentBusy, setConsentBusy] = useState(false);
	const [consentError, setConsentError] = useState('');

	const active = show && granted;
	const isFavorites = 'favorites' === type;

	const { main, isLoading: mainLoading } = useTemplatesMain(nonce, type, ajaxActionMain, active);
	const { templates: fTemplates, totalCount, refetchTemplates, isLoading: templatesLoading } = useTemplates(nonce, type, category, pageNumber, search, ajaxActionTemplates, perPage, active && !isFavorites);

	// { all, categories: { <slug>: { total } } }, from the counts endpoint.
	const counts = useAccessCounts(nonce, type, active && !isFavorites, ajaxActionCounts);

	const { favorites, toggleFavorite } = useFavorites(nonce, prefix, active);
	const { favTemplates, isLoading: favLoading } = useFavoriteTemplates(nonce, ajaxActionTemplates, favorites, active && isFavorites);

	// Connects or disconnects the library. The PHP stores the choice and answers { granted }.
	const onConsent = (allow) => {
		if (!consent?.ajaxAction || consentBusy) return;

		setConsentBusy(true);
		setConsentError('');

		wp.ajax
			.post(consent.ajaxAction, { _wpnonce: nonce, allow: allow ? '1' : '0' })
			.done((res) => {
				setConsentBusy(false);
				setGranted(!!res?.granted);

				if (!res?.granted) {
					setTemplates([]);
					setPageNumber(1);
				}
			})
			.fail((err) => {
				setConsentBusy(false);
				setConsentError('string' === typeof err && err ? err : __('Could not save your choice. Please try again.', 'faq-and-answers'));
			});
	};

	// The Favorites tab is filtered here, by category and search.
	const favVisible = useMemo(() => favTemplates.filter((item) => {
		if ('all' !== category && !(item.category || []).includes(category)) return false;

		if (search) {
			const q = search.toLowerCase();
			const matches = (item.title || '').toLowerCase().includes(q)
				|| (item.category || []).some((c) => c.toLowerCase().includes(q))
				|| (item.keywords || []).some((k) => k.toLowerCase().includes(q));
			if (!matches) return false;
		}

		return true;
	}), [favTemplates, category, search]);

	// Sidebar counts for the Favorites tab, from the favorite items.
	const favCounts = useMemo(() => {
		const result = { all: 0, categories: {} };

		favTemplates.forEach((item) => {
			result.all++;

			(item.category || []).forEach((cat) => {
				result.categories[cat] = result.categories[cat] || { total: 0 };
				result.categories[cat].total++;
			});
		});

		return result;
	}, [favTemplates]);

	// Category list for the Favorites sidebar: only categories that hold a
	// favorite, labelled like the real taxonomy where it has the slug.
	const favMain = useMemo(() => {
		const labelOf = {};
		['patterns-category', 'pages-category'].forEach((key) => {
			(main?.[key] || []).forEach((c) => { labelOf[c.name] = c.label; });
		});

		return {
			'patterns-category': Object.keys(favCounts.categories)
				.filter((name) => labelOf[name])
				.map((name) => ({ name, label: labelOf[name], count: favCounts.categories[name].total }))
		};
	}, [favCounts, main]);

	// Closing resets the filters, so the next open starts clean.
	useEffect(() => {
		if (!show) {
			setTemplates([]);
			setPageNumber(1);
			setType(types[0] || 'patterns');
			setCategory('all');
			setSearch('');
		}
	}, [show]);

	useEffect(() => {
		if (1 === pageNumber) {
			setTemplates(fTemplates);
		} else if (fTemplates.length > 0) {
			setTemplates((prev) => [...prev, ...fTemplates]);
		}
	}, [fTemplates]);

	return <>
		<button className='bPlTemplatesButton' onClick={() => setShow(true)}>
			{logo}
			{buttonLabel}
		</button>

		<Portal show={show}>
			<Modal {...{
				consent,
				granted,
				onConsent,
				consentBusy,
				consentError,
				logo,
				show,
				setShow,
				main: isFavorites ? favMain : main,
				mainLoading: isFavorites ? false : mainLoading,
				templates: isFavorites ? favVisible : templates,
				setTemplates,
				totalCount,
				templatesLoading: isFavorites ? favLoading : templatesLoading,
				types,
				type,
				refetchTemplates,
				setType,
				category,
				setCategory,
				counts: isFavorites ? favCounts : counts,
				pageNumber,
				setPageNumber,
				search,
				setSearch,
				nonce,
				modalTitle,
				ajaxActionImport,
				perPage,
				favorites,
				toggleFavorite
			}} />
		</Portal>
	</>;
};

export default TemplateLibrary;
