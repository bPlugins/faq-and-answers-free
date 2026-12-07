import { __ } from '@wordpress/i18n';

import BPLTemplateLibrary from '../../../bpl-tools/TemplateLibrary';

import { pluginIcon } from '../utils/icons';
import { prefix, pricingUrl } from '../utils/data';

/**
 * Awesome FAQ's Template Library button and modal.
 *
 * A thin wrapper: everything specific to this plugin — its name, its icon and
 * the endpoints it talks to — is passed in here, and the shared component owns
 * the rest of the behaviour.
 *
 * The nonce and the connection state arrive on `window.afaqTemplateLibrary`,
 * printed alongside this script by Templates::enqueue().
 *
 * The library opens on a Connect screen and requests nothing until an
 * administrator clicks Connect (saved by the afaq_template_consent action).
 * Editors are told that only an administrator can connect. The PHP endpoints
 * refuse to list templates until then as well; Disconnect, at the bottom of
 * the library's sidebar, brings the Connect screen back.
 *
 * Favourites has no action prop: the shared component builds that one from
 * `prefix` as `${prefix}_template_favorites`, which is why prefix has to stay
 * "afaq" to match the endpoint registered in PHP.
 */
const TemplateLibrary = () => {
	const { nonce = '', consent = {} } = window.afaqTemplateLibrary || {};

	return (
		<BPLTemplateLibrary
			prefix={prefix}
			logo={pluginIcon}
			buttonLabel={__('FAQ Template Library', 'faq-and-answers')}
			modalTitle={__('Awesome FAQ Templates', 'faq-and-answers')}
			types={['patterns']}
			pricingUrl={pricingUrl}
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
