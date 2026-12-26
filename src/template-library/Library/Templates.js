import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { parse } from '@wordpress/blocks';
import { Spinner } from '@wordpress/components';

import { sanitizeURL } from '../../../../bpl-tools/utils/common';
import { externalIcon, plusIcon, heartIcon, heartFillIcon } from '../../../../bpl-tools/utils/icons';

/**
 * The template gallery.
 *
 * Every template here can be imported, so each card has one action, Import,
 * which asks the plugin's PHP to prepare the markup (images are copied to the
 * Media Library) and inserts the blocks into the editor. Same markup and
 * classes as the shared gallery, so it looks the same.
 */
const Templates = ({
	type,
	setShow,
	mainLoading,
	templates,
	templatesLoading,
	children,
	nonce,
	ajaxActionImport,
	favorites,
	toggleFavorite
}) => {
	const [isLoading, setIsLoading] = useState(false);
	const [importError, setImportError] = useState('');

	// The PHP answers a failure with a translated sentence; a lost connection has none.
	const showError = (error) => {
		// eslint-disable-next-line no-console
		console.error(error);
		setImportError('string' === typeof error && error ? error : __('The template could not be imported. Please try again.', 'faq-and-answers'));
	};

	const importTemplate = (ID, original_content, itemType) => {
		setIsLoading(ID);
		setImportError('');

		wp.ajax
			// Answered by this site's own PHP; the import is not reported to any server.
			.post(ajaxActionImport, { _wpnonce: nonce, original_content, id: ID, type: itemType })
			.done((res) => {
				setIsLoading(false);

				if (!res) {
					showError('');
				} else {
					const content = res
						.replaceAll('\\"', '"')
						.replaceAll(`\\u003cbr\\u003e`, '<br/>')
						.replaceAll(`\\u003cstrong\\u003e`, '<strong>')
						.replaceAll(`\\u003c/strong\\u003e`, '</strong>')
						.replaceAll(`\\u003cem\\u003e`, '<em>')
						.replaceAll(`\\u003c/em\\u003e`, '</em>');

					try {
						wp.data.dispatch('core/block-editor').insertBlocks(parse(content));
						setShow(false);
					} catch (error) {
						showError(error);
					}
				}
			})
			.fail((error) => {
				showError(error);
				setIsLoading(false);
			});
	};

	// Spinner only while a fetch runs and nothing is on screen yet, so Load
	// More keeps the gallery in place.
	const isBusy = (templatesLoading || mainLoading) && !templates?.length;

	return <div className='modalBodyCanvas'>
		{importError && <div className='afaqTemplateError' role='alert'>{importError}</div>}

		{isBusy ?
			<div className='bPlPlaceCenter'>
				<Spinner className='bPlSpinner' />
			</div> :
			templates?.length ? <>
				<div className='bPlTemplatesGallery'>
					{templates.map((item) => {
						const { ID, original_content, title } = item;

						// URLs come from the template server: only http(s), never javascript: or data:.
						const preview_url = sanitizeURL(item.preview_url, ['http:', 'https:']);
						const thumbnail = sanitizeURL(item.thumbnail, ['http:', 'https:']);

						// On the Favorites tab items carry their own type in __type.
						const itemType = item.__type || type;
						const isFav = (favorites?.[itemType] || []).includes(ID);

						return <div className={`template ${'pages' === itemType ? 'isPages' : ''}`} key={`${itemType}-${ID}`}>
							<div className='templatePreview'>
								<div className='templateActions'>
									{preview_url && <a className='templatePreviewBtn' href={preview_url} target='_blank' rel='noreferrer' aria-label={__('Preview (opens in a new tab)', 'faq-and-answers')}>
										<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 640' aria-hidden='true'><path d='M320 96C239.2 96 174.5 132.8 127.4 176.6C80.6 220.1 49.3 272 34.4 307.7C31.1 315.6 31.1 324.4 34.4 332.3C49.3 368 80.6 420 127.4 463.4C174.5 507.1 239.2 544 320 544C400.8 544 465.5 507.2 512.6 463.4C559.4 419.9 590.7 368 605.6 332.3C608.9 324.4 608.9 315.6 605.6 307.7C590.7 272 559.4 220 512.6 176.6C465.5 132.9 400.8 96 320 96zM176 320C176 240.5 240.5 176 320 176C399.5 176 464 240.5 464 320C464 399.5 399.5 464 320 464C240.5 464 176 399.5 176 320zM320 256C320 291.3 291.3 320 256 320C244.5 320 233.7 317 224.3 311.6C223.3 322.5 224.2 333.7 227.2 344.8C240.9 396 293.6 426.4 344.8 412.7C396 399 426.4 346.3 412.7 295.1C400.5 249.4 357.2 220.3 311.6 224.3C316.9 233.6 320 244.4 320 256z' /></svg>
									</a>}

									<button
										className={`templateFavoriteBtn ${isFav ? 'isFav' : ''}`}
										aria-pressed={isFav}
										aria-label={isFav ? __('Remove from favorites', 'faq-and-answers') : __('Add to favorites', 'faq-and-answers')}
										onClick={() => toggleFavorite(itemType, ID)}
									>
										{isFav ? heartFillIcon : heartIcon}
									</button>
								</div>

								{/*
								  * Only a thumbnail is shown: a bundled template's comes from
								  * this site, an online one's only from the bPlugins template
								  * hosts (the PHP empties any other). There is no live preview
								  * of the markup as a fallback: rendering it would load every
								  * image host the template names, which the readme does not
								  * list. Without a thumbnail the card shows a placeholder.
								  */}
								<div className='templateMedia'>
									{thumbnail ?
										<img src={thumbnail} alt={title} className='templateThumbnail' referrerPolicy='no-referrer' /> :
										<div className='afaqTemplateNoThumb' aria-hidden='true'>
											<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'><rect x='3' y='3' width='18' height='18' rx='2' /><path d='M3 9h18M9 21V9' /></svg>
										</div>}
								</div>
							</div>

							<div className='templateFooter'>
								{title && <>
									{preview_url ?
										<a className='templateTitle' href={preview_url} target='_blank' rel='noreferrer'>
											<span>{title}</span>
											{externalIcon}
										</a> :
										<div className='templateTitle'>
											<span>{title}</span>
										</div>}
								</>}

								{original_content && <a
									role='button'
									tabIndex={0}
									className={`templateImportBtn ${isLoading === ID ? 'disabled' : ''}`}
									onClick={() => false === isLoading && importTemplate(ID, original_content, itemType)}
									onKeyDown={(e) => ('Enter' === e.key || ' ' === e.key) && false === isLoading && importTemplate(ID, original_content, itemType)}
								>
									{isLoading === ID ? <Spinner className='bPlSpinner' /> : <>
										{plusIcon}
										{__('Import', 'faq-and-answers')}
									</>}
								</a>}
							</div>
						</div>;
					})}
				</div>

				{children}
			</> :
			<div className='bPlPlaceCenter templatesNotFound'>
				{__('No Templates Found!!', 'faq-and-answers')}
			</div>}
	</div>;
};

export default Templates;
