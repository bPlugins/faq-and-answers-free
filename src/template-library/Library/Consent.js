/**
 * The Connect screen: what is shared with the template server, shown before an
 * administrator connects the online templates.
 *
 * The plugin's own copy of bpl-tools/TemplateLibrary/Components/Consent. The
 * shared one also names imports and favorites reported with usage tracking;
 * this plugin has no usage tracking and reports neither, so that line is left
 * out, and the images of an imported template are named instead. Keep the list
 * in step with includes/Templates and "External services" in readme.txt.
 * Styles come from the shared component; the icons are inline SVG, so this
 * screen loads nothing from outside.
 *
 * @param {object}   props
 * @param {object}   props.consent      { host, canGrant, termsUrl, privacyUrl }
 * @param {Function} props.onConsent    Connects (true) or disconnects (false).
 * @param {boolean}  props.consentBusy  Whether the choice is being saved.
 * @param {string}   props.consentError Message when saving failed.
 */

import { __, sprintf } from '@wordpress/i18n';
import { Spinner } from '@wordpress/components';

const svgProps = { xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' };

const libraryIcon = <svg {...svgProps}><rect x='3' y='3' width='7' height='9' rx='1.5' /><rect x='14' y='3' width='7' height='5' rx='1.5' /><rect x='14' y='12' width='7' height='9' rx='1.5' /><rect x='3' y='16' width='7' height='5' rx='1.5' /></svg>;
const linkIcon = <svg {...svgProps}><path d='M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71' /><path d='M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71' /></svg>;
const plugIcon = <svg {...svgProps}><path d='M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0V7zM12 17v5' /></svg>;
const layersIcon = <svg {...svgProps}><path d='m12 3 9 4.5-9 4.5-9-4.5L12 3z' /><path d='m3 12 9 4.5 9-4.5' /><path d='m3 16.5 9 4.5 9-4.5' /></svg>;
const searchIcon = <svg {...svgProps}><circle cx='11' cy='11' r='7' /><path d='m20 20-3.5-3.5' /></svg>;
const downloadIcon = <svg {...svgProps}><path d='M12 3v12M7 10l5 5 5-5M4 21h16' /></svg>;
const imageIcon = <svg {...svgProps}><rect x='3' y='3' width='18' height='18' rx='2' /><circle cx='9' cy='9' r='2' /><path d='m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21' /></svg>;
const shieldIcon = <svg {...svgProps}><path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' /><path d='m9 12 2 2 4-4' /></svg>;
const lockIcon = <svg {...svgProps}><rect x='4' y='11' width='16' height='10' rx='2' /><path d='M8 11V7a4 4 0 0 1 8 0v4' /></svg>;

const Consent = ({ consent, onConsent, consentBusy, consentError }) => {
	const { host = 'templates.bplugins.com', canGrant, termsUrl, privacyUrl } = consent;

	const sent = [
		{ icon: plugIcon, label: __('Plugin name and version', 'faq-and-answers') },
		{ icon: layersIcon, label: __('Template type, category and results page', 'faq-and-answers') },
		{ icon: searchIcon, label: __('Your search keywords', 'faq-and-answers') },
		{ icon: imageIcon, label: __('Thumbnails, loaded in your browser', 'faq-and-answers'), note: __('The server sees your IP address, as any website does.', 'faq-and-answers') },
		{ icon: downloadIcon, label: __('Images of a template you import, downloaded to your Media Library', 'faq-and-answers'), note: __('The server sees the IP address of your site\'s server.', 'faq-and-answers') }
	];

	return <div className='modalBodyCanvas'>
		<div className='templatesConsent'>
			<div className='templatesConsentHead'>
				<span className='templatesConsentBadge'>{libraryIcon}</span>

				<h2>{__('Connect to the Template Library', 'faq-and-answers')}</h2>

				<p>{sprintf(
					/* translators: %s: The template server's host name. */
					__('Ready-made templates are loaded from %s, a service run by bPlugins. Nothing is sent to it until you connect.', 'faq-and-answers'),
					host
				)}</p>
			</div>

			<div className='templatesConsentBody'>
				<div className='templatesConsentList'>
					<h3>{__('Shared while you browse', 'faq-and-answers')}</h3>

					<ul>{sent.map(({ icon, label, note }) => <li key={label}>
						<span className='templatesConsentItemIcon'>{icon}</span>
						<span className='templatesConsentItemText'>
							<span className='templatesConsentItemLabel'>
								{label}
							</span>
							{note && <span className='templatesConsentItemNote'>{note}</span>}
						</span>
					</li>)}</ul>
				</div>

				<p className='templatesConsentNever'>
					{shieldIcon}
					<span><strong>{__('Never shared:', 'faq-and-answers')}</strong> {__('your site address or any of your content.', 'faq-and-answers')}</span>
				</p>
			</div>

			<div className='templatesConsentActions'>
				{canGrant ?
					<>
						<button type='button' className='templatesConsentBtn' disabled={consentBusy} aria-busy={consentBusy || undefined} onClick={() => onConsent(true)}>
							{consentBusy ? <Spinner className='bPlSpinner' /> : <>{linkIcon}{__('Connect', 'faq-and-answers')}</>}
						</button>

						<p className='templatesConsentNote'>{__('You can disconnect at any time from the bottom of the library\'s sidebar.', 'faq-and-answers')}</p>
					</> :
					<p className='templatesConsentNote isLocked'>{lockIcon}{__('Only an administrator can connect the Template Library.', 'faq-and-answers')}</p>}

				{consentError && <p className='templatesConsentError' role='alert'>{consentError}</p>}
			</div>

			{(termsUrl || privacyUrl) && <p className='templatesConsentLinks'>
				{termsUrl && <a href={termsUrl} target='_blank' rel='noopener noreferrer'>{__('Terms of service', 'faq-and-answers')}</a>}
				{termsUrl && privacyUrl && <span aria-hidden='true'>·</span>}
				{privacyUrl && <a href={privacyUrl} target='_blank' rel='noopener noreferrer'>{__('Privacy policy', 'faq-and-answers')}</a>}
			</p>}
		</div>
	</div>;
};
export default Consent;
