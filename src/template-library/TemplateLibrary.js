import { __ } from '@wordpress/i18n';

import Library from './Library';

import { pluginIcon } from '../utils/icons';
import { prefix } from '../utils/data';

/**
 * Awesome FAQ's Template Library button and modal.
 *
 * A thin wrapper: everything specific to this plugin — its name, its icon and
 * the endpoints it talks to — is passed in here, and ./Library (built on the
 * shared bpl-tools Template Library, without its Free/Pro parts) owns
 * the rest of the behaviour.
 *
 * The nonce and the connection state arrive on `window.afaqTemplateLibrary`,
 * printed alongside this script by Templates::enqueue().
 *
 * The library opens on the templates that ship with the plugin, which this
 * site answers itself. Nothing is requested from the template server until an
 * administrator clicks "Connect online templates" in the sidebar and confirms
 * on the Connect screen (saved by the afaq_template_consent action); the PHP
 * makes no such request before then either. Other users are told that an
 * administrator can connect. Disconnect, at the bottom of the sidebar, goes
 * back to the bundled templates alone.
 *
 * Favourites has no action prop: the library builds that one from
 * `prefix` as `${prefix}_template_favorites`, which is why prefix has to stay
 * "afaq" to match the endpoint registered in PHP.
 */
const TemplateLibrary = () => {
	const { nonce = '', consent = {} } = window.afaqTemplateLibrary || {};

	return (
		<Library
			prefix={prefix}
			logo={pluginIcon}
			buttonLabel={__('FAQ Template Library', 'faq-and-answers')}
			modalTitle={__('Awesome FAQ Templates', 'faq-and-answers')}
			types={['patterns']}
			ajaxActionMain='afaq_templates_main'
			ajaxActionTemplates='afaq_templates'
			ajaxActionImport='afaq_template_import'
			ajaxActionCounts='afaq_template_counts'
			nonce={nonce}
			consent={{
				granted: !!consent.granted,
				canGrant: !!consent.canGrant,
				ajaxAction: 'afaq_template_consent',
				host: 'templates.bplugins.com',
				termsUrl: 'https://bplugins.com/terms-of-service/',
				privacyUrl: 'https://bplugins.com/privacy-policy/'
			}}
		/>
	);
};

export default TemplateLibrary;
