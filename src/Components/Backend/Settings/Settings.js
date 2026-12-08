import { __ } from '@wordpress/i18n';
import { InspectorControls, BlockControls } from '@wordpress/block-editor';
import { TabPanel } from '@wordpress/components';
import { tabController } from '../../../../../bpl-tools/utils/functions';
import { generalStyleTabs, toolTipPresets } from '../../../utils/options';
import General from './General/General';
import Style from './Style/Style';
import { compose } from '@wordpress/compose';
import { withSelect } from '@wordpress/data';
import { themeSwitch } from '../../../utils/functions';
import ThemeSwitcher from '../../../utils/panel/ThemeSwitcher';

const Settings = ({ attributes, setAttributes, device, siteUrl }) => {

	const { theme } = attributes || {};

	const siteLocation = `${siteUrl}/wp-admin/edit.php?post_type=faq_cpt&page=afaq_dashboard#/pricing`;

	return <>
		<InspectorControls>
			<TabPanel className='bPlTabPanel wp-block-b-blocks-test-purpose' activeClass='activeTab' tabs={generalStyleTabs} onSelect={tabController}>
				{
					tab => <>
						{'general' === tab.name && <General  {...{ attributes, setAttributes, device }}pricingUrl={siteLocation} />}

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

export default compose(
	withSelect((select) => {
		return {
			siteUrl: select('core').getSite()?.url,
		};
	})
)(Settings);
