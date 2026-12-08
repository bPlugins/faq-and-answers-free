import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __('General', 'faq-and-answers') },
	{ name: 'style', title: __('Style', 'faq-and-answers') }
];
export const themeOptions = [
	{ label: __('Default', 'faq-and-answers'), value: "default" },
	{ label: __('Theme One', 'faq-and-answers'), value: "themeThirteen" },
	{ label: __('Theme Two', 'faq-and-answers'), value: "themeNine" },
	{ label: __('Theme Three', 'faq-and-answers'), value: "themeOne" },
	{ label: __('Theme Four', 'faq-and-answers'), value: "themeFour" },
	{ label: __('Multi-Column Theme', 'faq-and-answers'), value: "themeTwo" }, 
	{ label: __('Vertical Tabs Theme', 'faq-and-answers'), value: "themeThree" },
];

export const toolTipPresets = themeOptions.map(({ label, value }) => ({
	label,
	value,
	height: "auto",
	width: "160px"
}));
