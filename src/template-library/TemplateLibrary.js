import { __ } from '@wordpress/i18n';

import BPLTemplateLibrary from '../../../bpl-tools/TemplateLibrary';

import { pluginIcon } from '../utils/icons';
import { prefix, pricingUrl } from '../utils/data';

/**
 * Awesome FAQ's Template Library button and modal.
 *
 * A thin wrapper: everything specific to this plugin — its name, its icon and the
 * endpoints it talks to — is passed in here,
 * and the shared component owns the rest of the behaviour.
 *
 * The nonce arrives on `window.afaqTemplateLibrary`, printed
 * alongside this script by Templates::enqueue(). Without the nonce every
 * endpoint refuses the request, which is why it is read rather than defaulted.
 *
 * Favourites has no action prop: the shared component builds that one from
 * `prefix` as `${prefix}_template_favorites`, which is why prefix has to stay
 * "afaq" to match the endpoint registered in PHP.
 */
const TemplateLibrary = () => {
	const { nonce = '' } = window.afaqTemplateLibrary || {};

	return (
		<BPLTemplateLibrary
			prefix={prefix}
			logo={pluginIcon}
			buttonLabel={__('FAQ Template Library', 'faq-and-answers')}
			modalTitle={__('Awesome FAQ Templates', 'faq-and-answers')}
			types={['patterns']}
			pricingUrl={pricingUrl}
			ajaxActionMain="afaq_templates_main"
			ajaxActionTemplates="afaq_templates"
			ajaxActionImport="afaq_template_import"
			ajaxActionCounts="afaq_template_counts"
			nonce={nonce}
		/>
	);
};

export default TemplateLibrary;
