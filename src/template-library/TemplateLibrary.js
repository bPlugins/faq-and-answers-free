import { __ } from '@wordpress/i18n';
import { Button } from '@wordpress/components';
import { useState } from 'react';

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
 * The nonce and the online-templates state arrive on `window.afaqTemplateLibrary`,
 * printed alongside this script by Templates::enqueue().
 *
 * Online templates are off until an administrator switches them on with the
 * cloud button next to the library button. Until then the library only shows
 * the templates bundled with the plugin and never contacts the template server.
 *
 * Favourites has no action prop: the shared component builds that one from
 * `prefix` as `${prefix}_template_favorites`, which is why prefix has to stay
 * "afaq" to match the endpoint registered in PHP.
 */
const TemplateLibrary = () => {
	const { nonce = '', remoteEnabled = false, canManage = false } = window.afaqTemplateLibrary || {};

	const [remote, setRemote] = useState(!!remoteEnabled);
	const [saving, setSaving] = useState(false);
	// Remounts the library after the switch, so it fetches its lists again.
	const [libraryKey, setLibraryKey] = useState(0);

	const toggleRemote = () => {
		const enable = !remote;

		if (enable) {
			// eslint-disable-next-line no-alert
			const ok = window.confirm(__('Load more templates from the bPlugins template library?\n\nThis connects to templates.bplugins.com and sends the template type, category and search text when you browse the library. You can switch it off again at any time.', 'faq-and-answers'));

			if (!ok) {
				return;
			}
		}

		setSaving(true);

		window.wp.ajax.post('afaq_template_remote', { _wpnonce: nonce, enabled: enable ? 1 : 0 })
			.done(() => {
				setRemote(enable);
				setLibraryKey((k) => k + 1);
			})
			.always(() => setSaving(false));
	};

	return (
		<div className='afaqTemplateLibraryWrap' style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
			<BPLTemplateLibrary
				key={libraryKey}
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

			{canManage && (
				<Button
					icon='cloud'
					size='compact'
					isPressed={remote}
					isBusy={saving}
					disabled={saving}
					onClick={toggleRemote}
					label={remote
						? __('Online templates are on (templates.bplugins.com). Click to switch off.', 'faq-and-answers')
						: __('Online templates are off. Click to load more templates from templates.bplugins.com.', 'faq-and-answers')}
					showTooltip
				/>
			)}
		</div>
	);
};

export default TemplateLibrary;
