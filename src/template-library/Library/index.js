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
 * The templates that ship with the plugin are always listed: they are answered
 * by this site's own PHP and need no connection. Online templates from the
 * template server are added only after an administrator connects; until then
 * the PHP asks the server nothing (see remote() in Templates.php). Connecting
 * shows the shared Consent screen first, with what is sent and where.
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
const TemplateLibrary = (props) => {
	const { logo, buttonLabel, consent = null, nonce } = props;

	const [show, setShow] = useState(false);

	// Whether online templates are connected. The bundled ones show either way.
	const [granted, setGranted] = useState(!consent || !!consent.granted);
	const [consentBusy, setConsentBusy] = useState(false);
	const [consentError, setConsentError] = useState('');

	// Connects or disconnects the online templates. The PHP stores the choice and answers { granted }.
	const onConsent = (allow) => {
		if (!consent?.ajaxAction || consentBusy) return;

		setConsentBusy(true);
		setConsentError('');

		wp.ajax
			.post(consent.ajaxAction, { _wpnonce: nonce, allow: allow ? '1' : '0' })
			.done((res) => {
				setConsentBusy(false);
				setGranted(!!res?.granted);
			})
			.fail((err) => {
				setConsentBusy(false);
				setConsentError('string' === typeof err && err ? err : __('Could not save your choice. Please try again.', 'faq-and-answers'));
			});
	};

	return <>
		<button className='bPlTemplatesButton' onClick={() => setShow(true)}>
			{logo}
			{buttonLabel}
		</button>

		<Portal show={show}>
			{/* Keyed by the connection: connecting or disconnecting starts the
			    list afresh, so online templates appear or go at once. */}
			<Library
				key={granted ? 'connected' : 'bundled'}
				{...props}
				{...{ show, setShow, granted, onConsent, consentBusy, consentError }}
			/>
		</Portal>
	</>;
};

/**
 * The library's data and modal, for one connection state.
 */
const Library = ({
	prefix,
	logo,
	modalTitle = __('Templates Library', 'faq-and-answers'),
	nonce,
	consent = null,
	ajaxActionMain,
	ajaxActionTemplates,
	ajaxActionImport,
	ajaxActionCounts,
	types = ['patterns', 'pages'],
	perPage = 9,
	show,
	setShow,
	granted,
	onConsent,
	consentBusy,
	consentError
}) => {
	const [type, setType] = useState(types[0] || 'patterns');
	const [category, setCategory] = useState('all');
	const [pageNumber, setPageNumber] = useState(1);
	const [search, setSearch] = useState('');
	const [templates, setTemplates] = useState([]);

	// Fetched from this site while the modal is open. The PHP adds the online
	// templates only when connected.
	const active = show;
	const isFavorites = 'favorites' === type;

	const { main, isLoading: mainLoading } = useTemplatesMain(nonce, type, ajaxActionMain, active);
	const { templates: fTemplates, totalCount, refetchTemplates, isLoading: templatesLoading } = useTemplates(nonce, type, category, pageNumber, search, ajaxActionTemplates, perPage, active && !isFavorites);

	// { all, categories: { <slug>: { total } } }, from the counts endpoint.
	const counts = useAccessCounts(nonce, type, active && !isFavorites, ajaxActionCounts);

	const { favorites, toggleFavorite } = useFavorites(nonce, prefix, active);
	const { favTemplates, isLoading: favLoading } = useFavoriteTemplates(nonce, ajaxActionTemplates, favorites, active && isFavorites);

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

	return <Modal {...{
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
	}} />;
};

export default TemplateLibrary;
