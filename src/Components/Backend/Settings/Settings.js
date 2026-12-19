import { __ } from '@wordpress/i18n';
import { InspectorControls, BlockControls } from '@wordpress/block-editor';
import { TabPanel } from '@wordpress/components';
import { tabController } from '../../../../../bpl-tools/utils/functions';
import { generalStyleTabs, toolTipPresets } from '../../../utils/options';
import General from './General/General';
import Style from './Style/Style';
import { themeSwitch } from '../../../utils/functions';
import ThemeSwitcher from '../../../utils/panel/ThemeSwitcher';

/**
 * "Upgrade to Pro" link of the settings card.
 *
 * Printed by PHP (faq-and-answers-block.php) into window.afaqBlock: the
 * dashboard's Pricing page from admin_url() for administrators, so it is
 * right on a subdirectory install, and the public pricing page for anyone
 * else, who cannot open the dashboard.
 */
const pricingUrl = window.afaqBlock?.pricingUrl || 'https://bplugins.com/products/faq-and-answers/pricing/';

const Settings = ({ attributes, setAttributes, device }) => {

	const { theme } = attributes || {};

	return <>
		<InspectorControls>
			<TabPanel className='bPlTabPanel' activeClass='activeTab' tabs={generalStyleTabs} onSelect={tabController}>
				{
					tab => <>
						{'general' === tab.name && <General  {...{ attributes, setAttributes, device }} pricingUrl={pricingUrl} />}

						{'style' === tab.name && <Style  {...{ attributes, setAttributes, device }} />}
					</>
				}
			</TabPanel>
		</InspectorControls>


		<BlockControls>
			<ThemeSwitcher
				themes={toolTipPresets}
				value={theme}
				isTooltip={false}
				visibleCount={7}
				buttonLabel={__("More Themes", "faq-and-answers")}
				onChange={(val) => setAttributes(themeSwitch(val, attributes))}
			/>
		</BlockControls>

	</>;
};

export default Settings;
