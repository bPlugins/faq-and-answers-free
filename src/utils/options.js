import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __('General', 'faq-and-answers') },
	{ name: 'style', title: __('Style', 'faq-and-answers') }
];
export const themeOptions = [
	{ label: "Default", value: "default" },
	{ label: "Theme One", value: "themeThirteen" },
	{ label: "Theme Two", value: "themeNine" },
	{ label: "Theme Three", value: "themeOne" },
	{ label: "Theme Four", value: "themeFour" },
	{ label: "Multi-Column Theme", value: "themeTwo" }, 
	{ label: "Vertical Tabs Theme", value: "themeThree" },
];

export const toolTipPresets = themeOptions.map(({ label, value }) => ({
	label,
	value,
	height: "auto",
	width: "160px"
}));
